<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { Bell } from '@lucide/vue';
import { useCustomersStore } from '@/stores/customersStore';
import { getReminderClass, getReminderLabel } from '@/utils/customerMetrics';

const { customers } = storeToRefs(useCustomersStore());
</script>

<template>
  <div
    class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between"
  >
    <div>
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-bold text-slate-800 flex items-center gap-2 text-sm">
          <Bell class="text-amber-500 w-4 h-4 animate-bounce" />
          <span>Upcoming Auto Reminders</span>
        </h3>
      </div>
      <div class="space-y-3 max-h-[220px] overflow-y-auto pr-1">
        <div
          v-for="c in customers"
          :key="c.id"
          class="p-3 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 flex items-center justify-between transition"
        >
          <div class="min-w-0">
            <p class="text-xs font-bold text-slate-800 truncate">{{ c.name }}</p>
            <p class="text-[10px] text-slate-500">Due: {{ c.dueDate }}</p>
          </div>
          <span
            class="text-[9px] px-2 py-0.5 rounded-full font-bold uppercase flex items-center gap-1"
            :class="getReminderClass(c.dueDate)"
          >
            <span class="inline-block w-1.5 h-1.5 rounded-full bg-current"></span>
            <span>{{ getReminderLabel(c.dueDate) }}</span>
          </span>
        </div>
      </div>
    </div>
    <div class="pt-4 border-t border-slate-100 mt-4">
      <p class="text-[10px] text-slate-400 italic">
        Rules defined in "Global Rules" govern when automated credit control letters execute.
      </p>
    </div>
  </div>
</template>
