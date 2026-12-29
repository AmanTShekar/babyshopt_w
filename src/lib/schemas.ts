import { z } from "zod";

export const cartLineInputSchema = z.object({
  productId: z.string().min(1).max(64),
  quantity: z.number().int().min(1).max(20),
});

export const paymentMethodSchema = z.enum(["upi", "card", "cod"]);

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters).")
    .max(80, "Keep your name under 80 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, "Enter a valid 10-digit phone number."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address so we can send your summary.")
    .or(z.literal("")),
  address: z
    .string()
    .trim()
    .min(8, "Enter your street address and house number.")
    .max(200, "Keep your address under 200 characters."),
  city: z
    .string()
    .trim()
    .min(2, "Enter your city name.")
    .max(60),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter a 6-digit Indian PIN code."),
  giftWrap: z.boolean().default(false),
  giftNote: z.string().trim().max(240, "Keep your gift note under 240 characters.").optional(),
  paymentMethod: paymentMethodSchema,
  items: z.array(cartLineInputSchema).min(1, "Your cart is empty."),
});

export const trackOrderSchema = z.object({
  orderId: z
    .string()
    .trim()
    .min(4, "Enter your order number (for example LN-TEST-1001)."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, "Enter the phone number used on the order."),
});

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name so we know who to reply to.")
    .max(80),
  phoneOrEmail: z
    .string()
    .trim()
    .min(5, "Enter a phone number or email address we can reach.")
    .max(120),
  message: z
    .string()
    .trim()
    .min(8, "Share a short note about how we can help.")
    .max(1000),
});

export type CheckoutPayload = z.infer<typeof checkoutSchema>;
export type PaymentMethod = z.infer<typeof paymentMethodSchema>;
export type TrackOrderInput = z.infer<typeof trackOrderSchema>;
export type ContactFormInput = z.infer<typeof contactFormSchema>;
