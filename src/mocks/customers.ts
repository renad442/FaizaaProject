import type { Customer, Rules } from '@/types/customer';

export const DEFAULT_CUSTOMERS: Customer[] = [
  {
    id: '300-00001',
    name: 'Aman Logistics Sdn Bhd',
    phone: '60123456789',
    creditLimit: 50000,
    currentBalance: 12000,
    creditAgingDays: 45,
    dueDate: '2026-07-01',
    orders: [
      { id: 'ORD001', date: '2026-05-10', amount: 4500 },
      { id: 'ORD002', date: '2026-06-15', amount: 7500 },
    ],
  },
  {
    id: '300-00002',
    name: 'Visionary Tech Enterprise',
    phone: '60198765432',
    creditLimit: 20000,
    currentBalance: 18500,
    creditAgingDays: 15,
    dueDate: '2026-06-25',
    orders: [{ id: 'ORD003', date: '2026-06-10', amount: 3200 }],
  },
  {
    id: '300-00003',
    name: 'Borneo Harvest Co.',
    phone: '601122334455',
    creditLimit: 35000,
    currentBalance: 5000,
    creditAgingDays: 72,
    dueDate: '2026-06-10',
    orders: [{ id: 'ORD004', date: '2026-02-15', amount: 5000 }],
  },
  {
    id: '300-00004',
    name: 'City Heights Retail',
    phone: '60177889900',
    creditLimit: 10000,
    currentBalance: 0,
    creditAgingDays: 0,
    dueDate: '2026-07-15',
    orders: [
      { id: 'ORD005', date: '2026-06-01', amount: 1200 },
      { id: 'ORD006', date: '2026-06-16', amount: 850 },
    ],
  },
  {
    id: '300-00005',
    name: 'Oceanic Marine Services',
    phone: '60122334411',
    creditLimit: 100000,
    currentBalance: 65000,
    creditAgingDays: 32,
    dueDate: '2026-06-20',
    orders: [
      { id: 'ORD007', date: '2026-04-28', amount: 25000 },
      { id: 'ORD008', date: '2026-05-10', amount: 40000 },
    ],
  },
];

export const DEFAULT_RULES: Rules = {
  whatsappTemplate:
    'Hi {name},\n\nWe noticed it has been some time since your last transaction with us. We are sharing updates to our catalog. Please review your balance status of {amount} which was registered on {last_order_date}. Thank you!',
  warningThreshold: 30,
  criticalThreshold: 60,
};

export const PERFORMANCE_CHART_MOCK = {
  labels: ['Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026', 'May 2026', 'Jun 2026'],
  revenueForecast: [45000, 52000, 48000, 61000, 55000, 72000],
  incurredReceivables: [38000, 42000, 51000, 45000, 40000, 49000],
};
