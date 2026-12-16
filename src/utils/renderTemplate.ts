import path from "path"

import { BudgetRead, CategoryRead, TransactionRead, TransactionSplit } from "@billos/firefly-iii-sdk"
import i18next from "i18next"
import nunjucks from "nunjucks"

import { env } from "../config"
import DynamicConfig, { VConfig } from "../modules/config/dynamic"
import { NotificationAction, NotificationActionMethod } from "../modules/notifiers/action"
import { BudgetSumUpData } from "./types/budgetSumUp"

// Available notification templates. Each value matches a file in
// templates/notifications. Using an enum keeps template references type-safe
// and avoids stringly-typed template names spread across the codebase.
export enum TemplateName {
  AutoImport = "auto-import.njk",
  BudgetOverspent = "budget-overspent.njk",
  BudgetSumUp = "budget-sumup.njk",
  UnbudgetedTransaction = "unbudgeted-transaction.njk",
  UncategorizedTransaction = "uncategorized-transaction.njk",
}

// Each template has its own context shape describing exactly the variables it
// expects. The TemplateContextMap binds every TemplateName to its context, so
// renderTemplate can enforce that callers pass the right data per template.
export type AutoImportContext = {
  diffExpenses: number
  diffDeposits: number
  diffTransfers: number
  expenses: TransactionRead[]
  deposits: TransactionRead[]
  transfers: TransactionRead[]
  accountBalance: string
  accountCurrency: string
}

export type BudgetOverspentContext = {
  budgetName: string
  spent: number
  limit: number
  currencySymbol: string
}

export type BudgetSumUpContext = {
  insights: BudgetSumUpData[]
  accountBalance: string
  accountCurrency: string
  remainingDays: number
  startDay: string
  endDay: string
}

export type UnbudgetedTransactionContext = {
  transaction: TransactionSplit
  transactionId: string
  budgets: BudgetRead[]
}

export type UncategorizedTransactionContext = {
  transaction: TransactionSplit
  transactionId: string
  categories: CategoryRead[]
  categoriesGroups: CategoryRead[][]
}

export type TemplateContextMap = {
  [TemplateName.AutoImport]: AutoImportContext
  [TemplateName.BudgetOverspent]: BudgetOverspentContext
  [TemplateName.BudgetSumUp]: BudgetSumUpContext
  [TemplateName.UnbudgetedTransaction]: UnbudgetedTransactionContext
  [TemplateName.UncategorizedTransaction]: UncategorizedTransactionContext
}

// Resolve the templates/notifications directory relative to this source file.
// __dirname is src/utils (tsx dev mode) or build/utils (compiled production mode).
// Going two levels up from either location reaches the project root, where
// templates/ lives alongside src/ and build/.
const templatesDir = path.join(__dirname, "..", "..", "templates", "notifications")

const njkEnv = nunjucks.configure(templatesDir, {
  // autoescape is intentionally disabled: the output is plain-text Markdown sent
  // to Discord / Gotify, not HTML. Enabling autoescape would corrupt Markdown
  // syntax (e.g. & → &amp;, < → &lt;) without providing any security benefit.
  autoescape: false,
  trimBlocks: true,
  lstripBlocks: true,
})

// Expose a subset of the application env config as a dedicated namespace in all templates.
// Only values that templates legitimately need are included; sensitive credentials
// (fireflyToken, webhookSecret, redis password, etc.) are intentionally excluded.
// Templates can reference these values as {{ env.fireflyUrl }}, {{ env.apiToken }}, etc.
njkEnv.addGlobal("env", {
  fireflyUrl: env.fireflyUrl,
  serviceUrl: env.serviceUrl,
  apiToken: env.apiToken,
})

njkEnv.addFilter("toFixed", (value: number | string, decimals: number) => {
  const num = parseFloat(String(value))
  return isNaN(num) ? String(value) : num.toFixed(decimals)
})

njkEnv.addFilter("UrlFireflyTransactionShow", (transactionId: string) => `${env.fireflyUrl}/transactions/show/${transactionId}`)

njkEnv.addFilter("UrlFireflyBudgets", () => `${env.fireflyUrl}/budgets`)

njkEnv.addFilter("UrlFireflyTransactions", () => `${env.fireflyUrl}/transactions/withdrawal`)

njkEnv.addFilter("UrlFireflyRules", () => `${env.fireflyUrl}/rules`)

njkEnv.addFilter(
  "UrlFireflyNewRule",
  (transaction: TransactionSplit) => `${env.fireflyUrl}/rules/create-from-journal/${transaction.transaction_journal_id}`,
)

// Builds a URL back to this service. The api_token query parameter is what
// authenticates notification links and action buttons; when no token is
// configured it is left out entirely rather than rendered as
// "api_token=undefined".
function sparkleftUrl(path: string): string {
  const url = `${env.serviceUrl}${path}`
  return env.apiToken ? `${url}?api_token=${env.apiToken}` : url
}

njkEnv.addFilter("UrlSparkleftCategorySet", (transactionId: string, categoryId: string) =>
  sparkleftUrl(`/transaction/${transactionId}/category/${categoryId}`),
)

njkEnv.addFilter("UrlSparkleftBudgetSet", (transactionId: string, budgetId: string) =>
  sparkleftUrl(`/transaction/${transactionId}/budget/${budgetId}`),
)

njkEnv.addFilter("UrlSparkleftCategorySetUI", (transactionId: string) => sparkleftUrl(`/transaction/${transactionId}/categories`))

njkEnv.addFilter("UrlSparkleftAutoImport", () => sparkleftUrl("/autoimport"))

njkEnv.addFilter("UrlSparkleftBudgetSumUp", () => sparkleftUrl("/api/budget-sumup"))

njkEnv.addFilter("UrlSparkleftControlPage", () => sparkleftUrl("/control"))

// Actions declared by the template currently being rendered. njkEnv.render is
// synchronous, so a single module-level collector cannot interleave between two
// renderTemplate calls.
let collectedActions: NotificationAction[] = []

// Renders a call as BOTH a Markdown link and a notification action button.
// The link keeps working everywhere Markdown is rendered (Gotify mobile,
// Discord, any browser), while Gotify >= 3.2.0 turns the collected actions into
// real buttons through the client::action extra. Buttons default to POST
// because Gotify triggers them with fetch(), which cannot follow the
// cross-origin redirect a GET on these endpoints answers with; the endpoints
// accept both verbs so the link and the button hit the same URL.
njkEnv.addGlobal("action", (label: string, url: string, method: NotificationActionMethod = "POST") => {
  collectedActions.push({ label, url, method })
  return new nunjucks.runtime.SafeString(`[${label}](<${url}>)`)
})

njkEnv.addFilter("TransactionSummary", ({ attributes }: TransactionRead) => {
  try {
    const [{ amount, description, currency_symbol, currency_decimal_places }] = attributes.transactions
    const beforeDecimal = 4
    const pad = (currency_decimal_places ?? 0) + beforeDecimal
    return `${Number(amount).toFixed(currency_decimal_places).padStart(pad, "\u00A0")} ${currency_symbol} - ${description}`
  } catch (error) {
    return `Invalid transaction data: ${(error as Error).message}`
  }
})

njkEnv.addFilter("i18n", function (this: { ctx: object }, str: string) {
  const translated = i18next.t(str)
  return njkEnv.renderString(translated, this.ctx)
})

// Maps each template to its i18next title translation key.
const templateTitleKeys: Record<TemplateName, string> = {
  [TemplateName.AutoImport]: "notif_title_auto_import",
  [TemplateName.BudgetOverspent]: "notif_title_budget_overspent",
  [TemplateName.BudgetSumUp]: "notif_title_budget_sumup",
  [TemplateName.UnbudgetedTransaction]: "notif_title_unbudgeted_transaction",
  [TemplateName.UncategorizedTransaction]: "notif_title_uncategorized_transaction",
}

export type RenderedTemplate = {
  title: string
  content: string
  actions: NotificationAction[]
}

export async function renderTemplate<T extends TemplateName>(templateName: T, context: TemplateContextMap[T]): Promise<RenderedTemplate> {
  const locale = await DynamicConfig.get(VConfig.Locale)

  i18next.changeLanguage(locale || "en")
  const title = i18next.t(templateTitleKeys[templateName])

  collectedActions = []
  const content = njkEnv.render(templateName, context).trim()
  const actions = collectedActions
  collectedActions = []

  return { title, content, actions }
}
