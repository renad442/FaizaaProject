<script setup lang="ts">
import { storeToRefs } from 'pinia';
import CreditAgingTable from '@/components/CreditAgingTable.vue';
import { useCustomersStore } from '@/stores/customersStore';

const { stats } = storeToRefs(useCustomersStore());
</script>

<template>
  <div class="space-y-6 max-w-6xl mx-auto">
    <div
      class="bg-gradient-to-r from-rose-900 to-slate-900 text-white p-6 rounded-2xl border border-rose-800 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
    >
      <div class="space-y-1">
        <h3 class="text-sm font-extrabold tracking-wider text-rose-300 uppercase">
          Attention Protocol Activated
        </h3>
        <p class="text-xs text-slate-300 max-w-xl">
          There are currently accounts with outstanding credit balances extending past acceptable
          limits. Ensure automatic notifications are calibrated.
        </p>
      </div>
      <div class="bg-rose-950/50 border border-rose-800/80 p-3 rounded-xl flex items-center gap-4">
        <div class="text-center px-4 border-r border-rose-800/40">
          <p class="text-2xl font-black text-rose-400">{{ stats.over30DaysCredit }}</p>
          <p class="text-[9px] text-rose-300 font-bold uppercase tracking-wider">
            Overdue &gt; 30d
          </p>
        </div>
        <div class="text-center px-4">
          <p class="text-2xl font-black text-red-500 animate-pulse">{{ stats.over60DaysCredit }}</p>
          <p class="text-[9px] text-rose-300 font-bold uppercase tracking-wider">
            Critical &gt; 60d
          </p>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div class="p-6 border-b border-slate-100 bg-slate-50/50">
        <h3 class="font-bold text-slate-800 text-sm">Credit Utilization & Aging Matrix</h3>
        <p class="text-xs text-slate-500">
          Monitor credit caps, active utilization, and critical aging windows.
        </p>
      </div>
      <CreditAgingTable />
    </div>
  </div>
</template>
