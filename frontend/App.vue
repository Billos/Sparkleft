<script setup lang="ts">
import { ref } from "vue"
import { Config } from "../src/endpoints/config.ts"
import AboutBlock from "./organisms/AboutBlock.vue"
import CategoryBlock from "./organisms/CategoryBlock.vue"
import ControlBlock from "./organisms/ControlBlock.vue"
import CurrentAccountsBlock from "./organisms/CurrentAccountsBlock.vue"
import NotifiersBlock from "./organisms/NotifiersBlock.vue"
import RolesBlock from "./organisms/RolesBlock.vue"
import SchedulesBlock from "./organisms/SchedulesBlock.vue"
import UserLocaleBlock from "./organisms/UserLocaleBlock.vue"

const config = ref<Config | undefined>()

// The UI is served as static files under /control, so the only token it can
// know is the one in its own URL: /control?api_token=...TOKEN. It is used for
// /api/config below and handed to every ActionButton through config.token.
const apiToken = new URLSearchParams(window.location.search).get("api_token") ?? undefined

async function updateConfig() {
  const params = new URLSearchParams({})
  if (apiToken) {
    params.append("api_token", apiToken)
  }
  const res = await fetch(`/api/config?${params.toString()}`)
  const data = (await res.json()) as Config
  config.value = { ...data, token: apiToken }
}

updateConfig()
</script>
<template>
  <div class="app">
    <main class="main">
      <div class="flex flex-row flex-wrap justify-center gap-6 sm:gap-10 m-4 sm:m-10">
        <ControlBlock :config @update:config="updateConfig" />
        <CategoryBlock :config @update:config="updateConfig" />
        <SchedulesBlock :config @update:config="updateConfig" />
        <RolesBlock :config @update:config="updateConfig" />
        <NotifiersBlock :config @update:config="updateConfig" />
        <UserLocaleBlock :config @update:config="updateConfig" />
        <CurrentAccountsBlock :config @update:config="updateConfig" />
        <AboutBlock :about="config?.about" />
      </div>
    </main>
  </div>
</template>
