import { vi } from "vitest"

// src/redis.ts instantiates ioredis at module load, so any test that
// transitively imports an endpoint, a job or the server used to open a real
// socket. Nothing listens on localhost:6379 in CI, and ioredis reports the
// failure asynchronously as an unhandled error event, which Vitest attributes
// to whichever test happens to be running — it also logs after teardown, hence
// the "Closing rpc while onUserConsoleLog was pending" rejection.
//
// Mocking ioredis itself, rather than src/redis.ts, covers every current and
// future importer. Test files that need to assert on Redis calls still mock
// "../redis" themselves; their mock takes precedence over this one.
vi.mock("ioredis", () => {
  class RedisMock {
    private store = new Map<string, string>()

    readonly status = "ready"

    async get(key: string): Promise<string | null> {
      return this.store.get(key) ?? null
    }

    async set(key: string, value: string): Promise<"OK"> {
      this.store.set(key, value)
      return "OK"
    }

    async del(key: string): Promise<number> {
      return this.store.delete(key) ? 1 : 0
    }

    async quit(): Promise<"OK"> {
      return "OK"
    }

    disconnect(): void {}

    on(): this {
      return this
    }

    once(): this {
      return this
    }

    off(): this {
      return this
    }

    duplicate(): RedisMock {
      return new RedisMock()
    }
  }

  return { default: RedisMock, Redis: RedisMock }
})
