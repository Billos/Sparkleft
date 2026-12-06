export type NotificationActionMethod = "GET" | "POST"

export type NotificationAction = {
  label: string
  url: string
  method: NotificationActionMethod
}
