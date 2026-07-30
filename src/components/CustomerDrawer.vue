<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { X, ShoppingBag, MessageSquare } from '@lucide/vue';
import { useUiStore } from '@/stores/uiStore';
import { useCustomersStore } from '@/stores/customersStore';
import { formatRM } from '@/utils/format';
import { generateWhatsAppUrl } from '@/utils/customerMetrics';

const uiStore = useUiStore();
const { selectedCustomer } = storeToRefs(uiStore);
const { closeCustomerDrawer, showToast } = uiStore;
const { rules } = storeToRefs(useCustomersStore());
</script>

<template>
  <Transition
    enter-active-class="transition ease-out duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition ease-in duration-200"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="selectedCustomer"
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 lg:p-12 z-50"
      @click.self="closeCustomerDrawer"
    >
      <div
        class="bg-white w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-full"
      >
        <div class="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h3 class="text-lg font-bold text-slate-800">{{ selectedCustomer.name }}</h3>
            <p class="text-xs text-slate-500">
              Phone: +{{ selectedCustomer.phone }} | CRM Segment Account
            </p>
          </div>
          <button
            class="p-2 hover:bg-rose-50 hover:text-rose-500 rounded-xl transition"
            @click="closeCustomerDrawer"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="p-6 overflow-y-auto space-y-6">
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-slate-900 p-4 rounded-xl text-white">
              <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                Active Ledger Balance
              </p>
              <p class="text-xl font-bold">{{ formatRM(selectedCustomer.currentBalance) }}</p>
            </div>
            <div class="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
              <p class="text-[9px] font-bold text-indigo-500 uppercase tracking-widest mb-1">
                Assigned Credit Cap
              </p>
              <p class="text-xl font-black text-indigo-900">
                {{ formatRM(selectedCustomer.creditLimit) }}
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-bold text-slate-800 mb-3 flex items-center gap-2 text-xs">
              <ShoppingBag class="text-indigo-500 w-4 h-4" />
              <span>Purchase History Logs</span>
            </h4>
            <div class="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              <div
                v-for="order in selectedCustomer.orders"
                :key="order.id"
                class="p-3 rounded-xl border border-slate-100 flex justify-between items-center text-xs hover:bg-slate-50 transition"
              >
                <div>
                  <p class="font-bold text-slate-800">{{ order.id }}</p>
                  <p class="text-[10px] text-slate-500">{{ order.date }}</p>
                </div>
                <p class="font-bold text-slate-900">{{ formatRM(order.amount) }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
          <button
            class="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl transition"
            @click="showToast('Invoice ledger downloaded successfully.')"
          >
            Export Ledger Details
          </button>
          <a
            :href="generateWhatsAppUrl(selectedCustomer, rules.whatsappTemplate)"
            target="_blank"
            class="flex-1 bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-600 transition shadow-md shadow-emerald-100"
          >
            <MessageSquare class="w-4 h-4 text-white" />
            <span>WhatsApp Channel</span>
          </a>
        </div>
      </div>
    </div>
  </Transition>
</template>
