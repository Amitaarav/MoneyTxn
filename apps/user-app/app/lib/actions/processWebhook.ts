"use server";

export async function processMockWebhook(
  token: string,
  userId: string,
  amount: string
) {
  const webhookUrl =
    process.env.WEBHOOK_URL || "http://localhost:3002/bankwebhook";

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-webhook-secret":
          process.env.WEBHOOK_SECRET || "bank_server_secret",
      },
      body: JSON.stringify({
        token,
        user_identifier: userId,
        amount,
      }),
    });

    if (!response.ok) {
      return {
        message: "Webhook failed",
      };
    }

    const data = await response.json();
    return {
      message: "Captured",
      data,
    };
  } catch {
    return {
      message: "Error connecting to webhook server",
    };
  }
}
