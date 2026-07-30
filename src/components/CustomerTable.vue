<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { Phone, ChevronRight, MessageSquare, Search } from '@lucide/vue';
import { useCustomersStore } from '@/stores/customersStore';
import { useUiStore } from '@/stores/uiStore';
import { formatRM, getInitials } from '@/utils/format';
import {
  getLastOrderAmount,
  getLastOrderDate,
  getDaysSinceLastOrder,
  generateWhatsAppUrl,
} from '@/utils/customerMetrics';

const { filteredCustomers, rules } = storeToRefs(useCustomersStore());
const { openCustomerDrawer } = useUiStore();
</script>

<template>
  <div class="overflow-x-auto">
    <table class="w-full text-left border-collapse">
      <thead>
        <tr class="bg-slate-50/80 border-b border-slate-100">
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
            Account Information
          </th>
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase tracking-wider">
            Contact Number
          </th>
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase tracking-wider text-right">
            Last Purchase Amount
          </th>
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase tracking-wider text-center">
            Status Indicators
          </th>
          <th class="p-4 text-slate-500 font-bold text-[10px] uppercase tracking-wider text-right">
            Actions
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr
          v-for="customer in filteredCustomers"
          :key="customer.id"
          class="hover:bg-indigo-50/30 transition group"
        >
          <td class="p-4">
            <div class="flex items-center gap-3">
              <div
                class="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs group-hover:bg-indigo-100 group-hover:text-indigo-700 transition"
              >
                <span>{{ getInitials(customer.name) }}</span>
              </div>
              <div>
                <p
                  class="font-bold text-slate-800 text-xs hover:text-indigo-600 cursor-pointer"
                  @click="openCustomerDrawer(customer)"
                >
                  {{ customer.name }}
                </p>
                <p class="text-[10px] text-slate-400">ID: {{ customer.id }}</p>
              </div>
            </div>
          </td>
          <td class="p-4">
            <div class="flex items-center gap-1.5 text-slate-600 text-xs">
              <Phone class="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span class="font-medium">+{{ customer.phone }}</span>
            </div>
          </td>
          <td class="p-4 text-right">
            <p class="text-xs font-bold text-slate-900">
              {{ formatRM(getLastOrderAmount(customer)) }}
            </p>
            <p class="text-[10px] text-slate-400">Date: {{ getLastOrderDate(customer) }}</p>
          </td>
          <td class="p-4 text-center">
            <span
              v-if="getDaysSinceLastOrder(customer) > 30"
              class="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full text-[10px] font-bold border border-amber-100"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              <span>{{ getDaysSinceLastOrder(customer) }}</span>
              Days Idle
            </span>
            <span
              v-else
              class="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-[10px] font-bold border border-emerald-100"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Active Segment
            </span>
          </td>
          <td class="p-4 text-right">
            <div class="flex items-center justify-end gap-2">
              <a
                v-if="getDaysSinceLastOrder(customer) > 30"
                :href="generateWhatsAppUrl(customer, rules.whatsappTemplate)"
                target="_blank"
                class="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:bg-emerald-700 shadow-md shadow-emerald-200 transition"
              >
                <MessageSquare class="w-3 h-3 text-white" stroke-width="2.5" />
                <span>WhatsApp Followup</span>
              </a>
              <button
                class="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition"
                @click="openCustomerDrawer(customer)"
              >
                <ChevronRight class="w-5 h-5" />
              </button>
            </div>
          </td>
        </tr>
        <tr v-if="filteredCustomers.length === 0">
          <td colspan="5" class="p-12 text-center">
            <Search class="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p class="font-bold text-slate-700">No customers found</p>
            <p class="text-xs text-slate-400 mt-1">
              Try tweaking your search term to match names or phone numbers.
            </p>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
