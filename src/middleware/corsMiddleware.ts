import { NextFunction, Request, Response } from "express"

import { env } from "../config"

// Gotify >= 3.2.0 renders client::action buttons in its web UI and triggers them
// with fetch() from the Gotify origin, so every endpoint reachable from a
// notification button has to answer cross-origin requests. Those requests are
// sent with credentials: "omit" and carry their own api_token in the query
// string, so allowing any origin by default does not widen the auth surface;
// set CORS_ORIGIN to pin it to the Gotify instance.
export function CorsMiddleware(req: Request, res: Response, next: NextFunction): void {
  res.setHeader("Access-Control-Allow-Origin", env.corsOrigin)
  res.setHeader("Vary", "Origin")
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type")

  if (req.method === "OPTIONS") {
    res.sendStatus(204)
    return
  }
  next()
}
