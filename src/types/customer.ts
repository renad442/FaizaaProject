export interface Order {
  id: string;
  date: string;
  amount: number;
}

export interface Customer {
  id: number;
  name: string;
  phone: string;
  creditLimit: number;
  currentBalance: number;
  creditAgingDays: number;
  dueDate: string;
  orders: Order[];
}

export interface Rules {
  whatsappTemplate: string;
  warningThreshold: number;
  criticalThreshold: number;
}

export interface NewCustomerInput {
  name: string;
  phone: string;
  creditLimit: number;
  currentBalance: number;
  creditAgingDays: number;
  dueDate: string;
}
