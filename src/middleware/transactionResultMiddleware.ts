import { Request, Response } from "express"

import { getTransactionShowLink } from "../utils/getTransactionShowLink"

export async function TransactionResultMiddleware(req: Request<{ transactionId: string }>, res: Response) {
  const { transactionId } = req.params
  const link = getTransactionShowLink(transactionId)

  // A GET comes from the Markdown link being opened in a browser: send the user
  // to the transaction. A POST comes from a Gotify action button, which calls
  // the endpoint with fetch() and would choke on a cross-origin redirect to
  // Firefly, so hand the link back in the body instead.
  if (req.method === "POST") {
    return res.status(200).json({ message: "Transaction updated", transactionId, link })
  }
  return res.redirect(link)
}
