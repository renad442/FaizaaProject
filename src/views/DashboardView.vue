<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { TrendingUp, MessageSquare, AlertTriangle, Clock } from '@lucide/vue';
import StatCard from '@/components/StatCard.vue';
import PerformanceChart from '@/components/PerformanceChart.vue';
import RemindersQueue from '@/components/RemindersQueue.vue';
import { useCustomersStore } from '@/stores/customersStore';
import { formatRM } from '@/utils/format';

const { stats } = storeToRefs(useCustomersStore());
</script>

<template>
  <div class="space-y-6 max-w-6xl mx-auto">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        :icon="TrendingUp"
        label="Total Receivable"
        :value="formatRM(stats.totalReceivable)"
        hint="Outstanding limits across accounts"
      />
      <StatCard
        :icon="MessageSquare"
        label="Follow-ups Due"
        :value="stats.followUpNeeded"
        hint="Last order > 30 Days"
        color="amber"
      />
      <StatCard
        :icon="AlertTriangle"
        label="Overdue > 30d"
        :value="stats.over30DaysCredit"
        hint="Aging risk flagged"
        color="rose"
      />
      <StatCard
        :icon="Clock"
        label="Critical > 60d"
        :value="stats.over60DaysCredit"
        hint="Action required immediately"
        color="red"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div class="flex justify-between items-center mb-6">
          <h3 class="font-bold text-slate-800 flex items-center gap-2 text-sm">
            <TrendingUp class="text-indigo-500 w-4 h-4" />
            <span>Collections vs Revenue Forecast</span>
          </h3>
          <span class="text-[10px] font-bold bg-slate-100 px-2 py-1 rounded text-slate-500"
            >2026 Financial Track</span
          >
        </div>
        <PerformanceChart />
      </div>

      <RemindersQueue />
    </div>
  </div>
</template>
