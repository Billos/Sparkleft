import pino from "pino"

import DynamicConfig, { VConfig } from "../../modules/config/dynamic"
import { getNotifier } from "../../modules/notifiers"
import { redis } from "../../redis"
import { renderTemplate, TemplateContextMap, TemplateName } from "../../utils/renderTemplate"
import { getQueue } from "../queue"

const logger = pino()

export abstract class BaseJob<TArgs = unknown> {
  abstract readonly id: string

  readonly retryable: boolean = true

  readonly startDelay: number = 0

  readonly retryDelay: number = 60

  readonly uniqueNotificationKey?: string

  readonly cronPattern?: string

  readonly cronConfigKey?: VConfig

  getStartDelay(asap: boolean = false): number {
    if (asap) {
      return 2000 // 2 seconds
    }
    return this.startDelay * 1000
  }

  getRetryDelay(retryCount: number): number {
    return retryCount * this.retryDelay * 1000
  }

  async resolveCronPattern(): Promise<string | undefined> {
    if (this.cronConfigKey) {
      return (await DynamicConfig.get(this.cronConfigKey)) ?? undefined
    }
    return this.cronPattern
  }

  async init(): Promise<void> {
    const pattern = await this.resolveCronPattern()
    if (pattern) {
      await this.scheduleCronJob(pattern)
    }
  }

  async rescheduleCronJob(): Promise<void> {
    const pattern = await this.resolveCronPattern()
    if (pattern) {
      await this.scheduleCronJob(pattern)
    } else {
      await this.removeCronJob()
    }
  }

  private get repeatJobId(): string {
    return `${this.id}-repeat`
  }

  // The scheduler key BullMQ registers the repeatable job under.
  private get schedulerId(): string {
    return `${this.repeatJobId}-repeat`
  }

  private async scheduleCronJob(pattern: string): Promise<void> {
    const queue = await getQueue()
    const id = this.repeatJobId
    logger.info("Setting up scheduler for %s with cron '%s'", id, pattern)
    try {
      await queue.upsertJobScheduler(this.schedulerId, { pattern }, { name: id, data: { job: id } })
    } catch (err) {
      logger.error({ err }, "Failed to set up scheduler for job %s", id)
    }
  }

  private async removeCronJob(): Promise<void> {
    const queue = await getQueue()
    const id = this.repeatJobId
    logger.info("Removing scheduler for %s", id)
    try {
      await queue.removeJobScheduler(this.schedulerId)
    } catch (err) {
      logger.error({ err }, "Failed to remove scheduler for job %s", id)
    }
  }

  async sendUniqueNotification<T extends TemplateName>(template: T, data: TemplateContextMap[T]): Promise<void> {
    if (!this.uniqueNotificationKey) {
      throw new Error("uniqueNotificationKey is not set for this job")
    }
    const notifier = await getNotifier()
    if (!notifier) {
      logger.warn("No notifier configured, skipping notification for job %s", this.id)
      return
    }
    const previousNotificationId = await redis.get(this.uniqueNotificationKey)
    if (previousNotificationId) {
      logger.info("Deleting previous notification with ID %s", previousNotificationId)
      try {
        await notifier.deleteMessage(previousNotificationId)
      } catch (err) {
        logger.error({ err }, "Failed to delete previous notification with ID %s", previousNotificationId)
      }
    }

    const { title, content, actions } = await renderTemplate(template, data)
    const notificationId = await notifier.sendMessage(title, content, actions)
    await redis.set(this.uniqueNotificationKey, notificationId)
  }
}

export abstract class SimpleJob<TArgs = { data?: { nextMonth?: boolean } }> extends BaseJob<TArgs> {
  abstract run(args: TArgs): Promise<void>
}

export abstract class TransactionJob<TArgs = { transactionId: string }> extends BaseJob<TArgs> {
  abstract run(args: TArgs): Promise<void>
}

export abstract class BudgetJob<TArgs = { budgetId: string }> extends BaseJob<TArgs> {
  abstract run(args: TArgs): Promise<void>
}

export abstract class EndpointJob<TArgs = { transactionId: string; data: unknown }> extends BaseJob<TArgs> {
  abstract run(args: TArgs): Promise<void>
}
