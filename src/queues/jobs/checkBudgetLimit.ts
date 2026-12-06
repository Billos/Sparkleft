import { BudgetLimitStoreWritable, BudgetRead, BudgetsService } from "@billos/firefly-iii-sdk"
import pino from "pino"

import { client } from "../../client"
import DynamicConfig, { VConfig } from "../../modules/config/dynamic"
import { getNotifier } from "../../modules/notifiers"
import { getEndOfCurrentMonth, getStartOfCurrentMonth } from "../../utils/date"
import { renderTemplate, TemplateName } from "../../utils/renderTemplate"
import { addBudgetJobToQueue } from "../utils"
import { BudgetJob } from "./BaseJob"

const logger = pino()

function getSpent(budget: BudgetRead): number {
  const { spent } = budget.attributes
  if (!spent || !spent.length) {
    return 0
  }
  const [sum] = spent
  return -parseFloat(sum.sum ?? "0")
}

export class CheckBudgetLimitJob extends BudgetJob {
  readonly id = "check-budget-limit"

  override readonly startDelay = 5

  async run({ budgetId }: { budgetId: string }): Promise<void> {
    if (!budgetId) {
      logger.error("No budgetId provided for CheckBudgetLimit job")
      return
    }
    const start = getStartOfCurrentMonth()
    const end = getEndOfCurrentMonth()

    const { data: budget } = await BudgetsService.getBudget({ client, path: { id: budgetId }, query: { start, end } })

    if (!budget) {
      logger.error("Budget with id %s not found", budgetId)
      return
    }

    const [billsBudgetId, leftoversBudgetId] = await Promise.all([
      DynamicConfig.get(VConfig.RoleBudgetBillsId),
      DynamicConfig.get(VConfig.RoleBudgetLeftoversId),
    ])

    if (budget.id === billsBudgetId) {
      logger.debug("Budget is Bills budget, skipping review of budget limit")
      return
    }
    if (budget.id === leftoversBudgetId) {
      logger.debug("Budget is Leftovers budget, skipping review of budget limit")

      return
    }

    logger.info("Reviewing budget limit for %s with id %s", budget.attributes.name, budget.id)

    const {
      data: [existingLimits],
    } = await BudgetsService.listBudgetLimitByBudget({ client, path: { id: budget.id }, query: { start, end } })

    const currencySymbol = budget.attributes.currency_code === "EUR" ? "€" : "$"
    const spent = getSpent(budget)
    const limit = parseFloat(existingLimits?.attributes.amount ?? "0") || 0

    if (spent <= limit) {
      logger.info("Budget is within limit. Spent: %d, Limit: %d", spent, limit)
      return
    }

    logger.info("Budget is overspent! Spent: %d, Limit: %d", spent, limit)
    // Setting the limit to spent and sending a notification
    const body: BudgetLimitStoreWritable = { amount: spent.toString(), start, end, fire_webhooks: true }

    if (!existingLimits) {
      logger.info("No existing limits found, creating a new one")
      await BudgetsService.storeBudgetLimit({ client, path: { id: budget.id }, body })
    } else {
      await BudgetsService.updateBudgetLimit({ client, path: { id: budget.id, limitId: existingLimits.id }, body })
    }

    const { title, content, actions } = await renderTemplate(TemplateName.BudgetOverspent, {
      budgetName: budget.attributes.name,
      spent,
      limit,
      currencySymbol,
    })
    const notifier = await getNotifier()
    if (notifier) {
      await notifier.sendMessage(title, content, actions)
    }
  }

  override async init(): Promise<void> {
    logger.info("Initializing CheckBudgetLimit jobs for all budgets")
    const start = getStartOfCurrentMonth()
    const end = getEndOfCurrentMonth()
    const { data: budgets } = await BudgetsService.listBudget({ client, query: { start, end, limit: 100 } })
    const [billsBudgetId, leftoversBudgetId] = await Promise.all([
      DynamicConfig.get(VConfig.RoleBudgetBillsId),
      DynamicConfig.get(VConfig.RoleBudgetLeftoversId),
    ])
    for (const budget of budgets) {
      if (budget.id !== billsBudgetId && budget.id !== leftoversBudgetId) {
        await addBudgetJobToQueue(this, budget.id)
      }
    }
    logger.info("Initialized CheckBudgetLimit jobs for %d budgets", budgets.length)
  }
}
