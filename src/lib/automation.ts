// WhatsApp-style message templates for client automation
// Simulation only — no real API integration yet

import type { ClientMessage } from "../types";

const zar = new Intl.NumberFormat("en-ZA", {
  style: "currency",
  currency: "ZAR",
});

export const createQuoteMessage = (
  clientName: string,
  total: number,
  deposit: number
): ClientMessage => {
  const message = `Hi ${clientName},

We've prepared a quote for your project.

Total: ${zar.format(total)}
Deposit required: ${zar.format(deposit)}
Balance due: ${zar.format(total - deposit)}

The deposit holds your slot. Once approved, we'll move into production.

Reply YES to approve or let us know if you have questions.

— Namane Supply`;

  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    clientName,
    channel: "WhatsApp",
    templateType: "quote",
    message,
    status: "draft",
    createdAt: new Date().toISOString(),
  };
};

export const createDepositReminder = (
  clientName: string,
  deposit: number
): ClientMessage => {
  const message = `Hi ${clientName},

Just a friendly reminder that we're holding your slot for production. The deposit of ${zar.format(deposit)} is due to confirm.

Once we receive it, we'll start immediately.

Ready? Just let us know!

— Namane Supply`;

  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    clientName,
    channel: "WhatsApp",
    templateType: "deposit_reminder",
    message,
    status: "draft",
    createdAt: new Date().toISOString(),
  };
};

export const createJobReadyMessage = (
  clientName: string,
  product: string
): ClientMessage => {
  const message = `Hi ${clientName},

Great news! Your ${product} is ready for collection.

We've quality-checked everything. Come pick it up at your convenience.

Message us when you're on the way.

— Namane Supply`;

  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    clientName,
    channel: "WhatsApp",
    templateType: "job_ready",
    message,
    status: "draft",
    createdAt: new Date().toISOString(),
  };
};

export const createReorderMessage = (
  clientName: string,
  product: string
): ClientMessage => {
  const message = `Hi ${clientName},

We loved making your ${product}. Your design and specs are still in our system.

Need more? We can have them ready quickly.

Just send us the quantity and deadline.

— Namane Supply`;

  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    clientName,
    channel: "WhatsApp",
    templateType: "reorder",
    message,
    status: "draft",
    createdAt: new Date().toISOString(),
  };
};

export const createCustomMessage = (
  clientName: string,
  text: string
): ClientMessage => {
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    clientName,
    channel: "WhatsApp",
    templateType: "custom",
    message: text,
    status: "draft",
    createdAt: new Date().toISOString(),
  };
};
