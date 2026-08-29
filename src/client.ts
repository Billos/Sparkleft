import { createClient } from "@billos/firefly-iii-sdk/client"

import { env } from "./config"

const client = createClient({
  auth: env.fireflyToken,
  baseUrl: `${env.fireflyUrl}/api`,
  throwOnError: true,
  headers: {
    Accept: "application/json",
  },
})

const paypalClient = createClient({
  auth: env.fireflyPaypalAccountToken,
  baseUrl: `${env.fireflyUrl}/api/paypal`,
  throwOnError: true,
  headers: {
    Accept: "application/json",
  },
})

export { client, paypalClient }
