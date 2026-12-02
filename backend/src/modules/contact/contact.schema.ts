/* ===========================================================================
   ماژول تماس — اعتبارسنجی ورودی (Zod)
   =========================================================================== */

import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "نام باید حداقل ۲ نویسه باشد").max(120),
  email: z.string().trim().email("ایمیل معتبر نیست").max(254),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().max(200).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "متن پیام باید حداقل ۱۰ نویسه باشد")
    .max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;
