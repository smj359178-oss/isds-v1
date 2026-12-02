/* ===========================================================================
   ماژول تماس — سرویس داده (Prisma)
   =========================================================================== */

import { db } from "../../lib/db";
import type { ContactInput } from "./contact.schema";

export async function saveContactMessage(input: ContactInput) {
  const { name, email, phone, subject, message } = input;
  return db.contactMessage.create({
    data: {
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
    },
  });
}

export async function countContactMessages(): Promise<number> {
  return db.contactMessage.count();
}
