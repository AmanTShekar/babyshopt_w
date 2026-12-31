import { randomBytes } from "node:crypto";
import { getProductById } from "@/data/catalog";
import type { CheckoutPayload, PaymentMethod } from "@/lib/schemas";
import { shopConfig } from "@/config/shop";

export interface StoredOrderItem {
  productId: string;
  slug: string;
  name: string;
  ageLabel: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface StoredOrder {
  id: string;
  createdAt: string;
  status: "Test order placed";
  isTestMode: true;
  customer: {
    fullName: string;
    phone: string;
    phoneLast4: string;
    email: string;
    address: string;
    city: string;
    pincode: string;
    giftWrap: boolean;
    giftNote?: string;
  };
  paymentMethod: PaymentMethod;
  items: StoredOrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

const MAX_MEMORY_ORDERS = 200;
const orderMemory = new Map<string, StoredOrder>();

function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "").slice(-10);
}

export function createTestOrder(payload: CheckoutPayload): StoredOrder {
  const items: StoredOrderItem[] = [];
  for (const line of payload.items) {
    const product = getProductById(line.productId);
    if (!product) {
      throw new Error(`Item not found: ${line.productId}`);
    }
    const lineTotal = product.price * line.quantity;
    items.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      ageLabel: product.ageLabel,
      unitPrice: product.price,
      quantity: line.quantity,
      lineTotal,
    });
  }

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = shopConfig.testModeShippingFlat;
  const total = subtotal + shipping;

  const shortDigits = String(Date.now()).slice(-4);
  const randHex = randomBytes(2).toString("hex").toUpperCase();
  const id = `LN-${shortDigits}${randHex}`;

  const order: StoredOrder = {
    id,
    createdAt: new Date().toISOString(),
    status: "Test order placed",
    isTestMode: true,
    customer: {
      fullName: payload.fullName,
      phone: normalizePhone(payload.phone),
      phoneLast4: normalizePhone(payload.phone).slice(-4),
      email: payload.email,
      address: payload.address,
      city: payload.city,
      pincode: payload.pincode,
      giftWrap: payload.giftWrap,
      giftNote: payload.giftNote,
    },
    paymentMethod: payload.paymentMethod,
    items,
    subtotal,
    shipping,
    total,
  };

  if (orderMemory.size >= MAX_MEMORY_ORDERS) {
    const oldestKey = orderMemory.keys().next().value;
    if (oldestKey) orderMemory.delete(oldestKey);
  }
  orderMemory.set(id.toUpperCase(), order);
  return order;
}

export function findTestOrder(orderId: string, phone: string): StoredOrder | null {
  const normalized = normalizePhone(phone);
  if (normalized.length < 10) return null;
  const found = orderMemory.get(orderId.trim().toUpperCase());
  if (!found || normalized !== found.customer.phone) {
    return null;
  }
  return found;
}
