/* ===========================================================================
   ماژول تماس — کنترلر
   پاسخ‌های استاندارد JSON و بدون افشای جزئیات داخلی خطاها
   =========================================================================== */

import type { Request, Response, NextFunction } from "express";
import { contactSchema } from "./contact.schema";
import { saveContactMessage } from "./contact.service";

/**
 * POST /api/contact — ثبت پیام فرم تماس
 */
export async function postContact(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      res.status(400).json({
        ok: false,
        error: first?.message ?? "داده‌های ارسالی معتبر نیست.",
      });
      return;
    }

    await saveContactMessage(parsed.data);

    res.status(201).json({
      ok: true,
      message:
        "پیام شما با موفقیت ثبت شد. تیم ISDS در اسرع وقت با شما در ارتباط خواهد بود.",
    });
  } catch (error) {
    next(error);
  }
}
