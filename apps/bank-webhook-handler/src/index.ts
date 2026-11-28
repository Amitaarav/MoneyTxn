import express from "express";
import db from "@repo/db/client";
import z from "zod";

const app = express();
app.use(express.json());

const bankWebhookSchema = z.object({
  token: z.string(),
  user_identifier: z.string(),
  amount: z.string(),
});

const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || "bank_server_secret";
const PORT = Number(process.env.PORT) || 3002;

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/bankwebhook", async (req: any, res: any) => {
  const secret = req.headers["x-webhook-secret"];
  if (secret !== WEBHOOK_SECRET) {
    return res.status(403).json({
      message: "Unauthorized",
    });
  }

  const { success, data: paymentInformation } = bankWebhookSchema.safeParse(
    req.body
  );

  if (!success) {
    return res.status(400).json({
      message: "Invalid request format",
    });
  }

  const parsedAmount = Number(paymentInformation.amount);
  if (!Number.isInteger(parsedAmount) || parsedAmount <= 0) {
    return res.status(400).json({
      message: "Invalid amount",
    });
  }

  try {
    const transactionStatus = await db.rampTransaction.findFirst({
      where: {
        token: paymentInformation.token,
      },
    });

    if (!transactionStatus) {
      return res.status(400).json({
        message: "Invalid token",
      });
    }

    if (transactionStatus.status !== "Processing") {
      return res.status(400).json({
        message: "Transaction already processed",
      });
    }

    await db.$transaction([
      db.balance.upsert({
        where: {
          userId: paymentInformation.user_identifier,
        },
        update: {
          amount: {
            increment: parsedAmount,
          },
        },
        create: {
          userId: paymentInformation.user_identifier,
          amount: parsedAmount,
          locked: 0,
        },
      }),
      db.rampTransaction.update({
        where: {
          token: paymentInformation.token,
        },
        data: {
          status: "Success",
          settledAt: new Date(),
        },
      }),
    ]);

    return res.json({
      message: "Captured",
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      message: "Error while processing webhook",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
