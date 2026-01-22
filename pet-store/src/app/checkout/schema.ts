import { z } from 'zod';
import { FORM } from '@/messages';

export const shippingSchema = z.object({
  fullName: z
    .string()
    .min(1, FORM.REQUIRED)
    .min(2, FORM.MIN_LENGTH(2))
    .max(100, FORM.MAX_LENGTH(100)),
  phone: z
    .string()
    .min(1, FORM.REQUIRED)
    .regex(/^[0-9]{10,11}$/, FORM.PHONE_FORMAT),
  address: z
    .string()
    .min(1, FORM.REQUIRED)
    .min(5, FORM.MIN_LENGTH(5))
    .max(200, FORM.MAX_LENGTH(200)),
  city: z
    .string()
    .min(1, FORM.REQUIRED),
  district: z
    .string()
    .min(1, FORM.REQUIRED),
  ward: z
    .string()
    .min(1, FORM.REQUIRED),
  note: z
    .string()
    .max(500, FORM.MAX_LENGTH(500))
    .optional(),
});

export type ShippingFormData = z.infer<typeof shippingSchema>;
