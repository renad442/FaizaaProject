<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { Phone, RefreshCw } from '@lucide/vue';
import { useCustomersStore } from '@/stores/customersStore';
import { useUiStore } from '@/stores/uiStore';
import { formatRM } from '@/utils/format';
import { getUtilizationPercent, getReminderClass, getReminderLabel } from '@/utils/customerMetrics';

const { filteredCustomers } = storeToRefs(useCustomersStore());
const { openCustomerDrawer } = useUiStore();
</script>

<template>
  <div class="overflow-x-auto">
    <table class="w-full text-left">
      <thead>
        <tr class="bg-slate-50/80 border-b border-slate-100">
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase">Account Title</th>
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase">Contact Number</th>
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase">
            Credit Limit Utilization
          </th>
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase text-right">
            Outstanding Balance
          </th>
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase text-center">
            Aging Status
          </th>
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase text-center">
            Auto Reminder
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr
          v-for="customer in filteredCustomers"
          :key="customer.id"
          class="hover:bg-slate-50 transition"
        >
          <td class="p-4">
            <p
              class="font-bold text-slate-800 text-xs hover:text-indigo-600 cursor-pointer"
              @click="openCustomerDrawer(customer)"
            >
              {{ customer.name }}
            </p>
            <p class="text-[10px] text-slate-400 uppercase font-black">
              Limit: {{ formatRM(customer.creditLimit) }}
            </p>
          </td>
          <td class="p-4">
            <div class="flex items-center gap-1.5 text-slate-600 text-xs">
              <Phone class="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span class="font-medium">+{{ customer.phone }}</span>
            </div>
          </td>
          <td class="p-4 max-w-xs">
            <div class="flex items-center gap-3">
              <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-700"
                  :class="
                    getUtilizationPercent(customer) > 80
                      ? 'bg-rose-500 shadow-sm shadow-rose-200'
                      : 'bg-emerald-500'
                  "
                  :style="{ width: getUtilizationPercent(customer) + '%' }"
                ></div>
              </div>
              <span class="text-[10px] font-bold text-slate-600"
                >{{ Math.round(getUtilizationPercent(customer)) }}%</span
              >
            </div>
          </td>
          <td class="p-4 text-right">
            <p class="font-extrabold text-slate-900 text-xs">
              {{ formatRM(customer.currentBalance) }}
            </p>
            <p class="text-[9px] text-slate-400">Due: {{ customer.dueDate }}</p>
          </td>
          <td class="p-4 text-center">
            <span
              v-if="customer.currentBalance > 0"
              class="px-2.5 py-1 rounded text-[10px] font-bold"
              :class="
                customer.creditAgingDays > 60
                  ? 'bg-red-50 text-red-700 border border-red-100'
                  : customer.creditAgingDays > 30
                    ? 'bg-amber-50 text-amber-700 border border-amber-100'
                    : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
              "
            >
              {{ customer.creditAgingDays }} Days Overdue
            </span>
            <span v-else class="text-[10px] font-extrabold text-emerald-500 tracking-wider"
              >CLEARED</span
            >
          </td>
          <td class="p-4 text-center">
            <span
              class="inline-flex items-center gap-1.5 text-[10px] font-semibold"
              :class="getReminderClass(customer.dueDate)"
            >
              <RefreshCw
                class="w-3 h-3 animate-spin shrink-0"
                style="animation-duration: 4s"
                stroke-width="2.5"
              />
              <span>{{ getReminderLabel(customer.dueDate) }}</span>
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
