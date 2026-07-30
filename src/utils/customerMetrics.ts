import type { Customer } from '@/types/customer';
import { formatRM } from '@/utils/format';

// Matches legacy hardcoded demo date; replaced with a real clock in Phase 4.
const SYSTEM_DATE = new Date('2026-06-17');

export function getLastOrderDate(customer: Customer | null | undefined): string {
  if (!customer || customer.orders.length === 0) return 'N/A';
  return customer.orders[customer.orders.length - 1].date;
}

export function getLastOrderAmount(customer: Customer | null | undefined): number {
  if (!customer || customer.orders.length === 0) return 0;
  return customer.orders[customer.orders.length - 1].amount;
}

export function getDaysSinceLastOrder(customer: Customer): number {
  const lastDateStr = getLastOrderDate(customer);
  if (lastDateStr === 'N/A') return 999;
  const diffTime = SYSTEM_DATE.getTime() - new Date(lastDateStr).getTime();
  return Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
}

export function getUtilizationPercent(customer: Customer): number {
  if (!customer || customer.creditLimit <= 0) return 0;
  const percent = (customer.currentBalance / customer.creditLimit) * 100;
  return Math.min(percent, 100);
}

export function getReminderClass(dueDateStr: string | null | undefined): string {
  if (!dueDateStr) return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
  const days = Math.ceil(
    (new Date(dueDateStr).getTime() - SYSTEM_DATE.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (days <= 0) return 'bg-rose-50 text-rose-700 border border-rose-100';
  if (days <= 10) return 'bg-amber-50 text-amber-700 border border-amber-100';
  return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
}

export function getReminderLabel(dueDateStr: string | null | undefined): string {
  if (!dueDateStr) return 'Scheduled';
  const days = Math.ceil(
    (new Date(dueDateStr).getTime() - SYSTEM_DATE.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (days <= 0) return 'Overdue';
  if (days <= 10) return 'Alert Pending';
  return 'Scheduled';
}

export function generateWhatsAppUrl(
  customer: Customer | null | undefined,
  template: string,
): string {
  if (!customer) return '#';
  const message = template
    .replace(/{name}/g, customer.name)
    .replace(/{amount}/g, formatRM(customer.currentBalance))
    .replace(/{last_order_date}/g, getLastOrderDate(customer));

  return `https://wa.me/${customer.phone}?text=${encodeURIComponent(message)}`;
}
