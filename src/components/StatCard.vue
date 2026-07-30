<script setup lang="ts">
import type { Component } from 'vue';

type ColorScheme = 'indigo' | 'amber' | 'rose' | 'red';

withDefaults(
  defineProps<{
    icon: Component;
    label: string;
    value: string | number;
    hint: string;
    color?: ColorScheme;
  }>(),
  { color: 'indigo' },
);

const colorClasses: Record<
  ColorScheme,
  { border: string; iconBg: string; icon: string; value: string; hint: string }
> = {
  indigo: {
    border: 'hover:border-indigo-200',
    iconBg: 'bg-indigo-50',
    icon: 'text-indigo-600',
    value: 'text-slate-900',
    hint: 'text-slate-500',
  },
  amber: {
    border: 'hover:border-amber-200',
    iconBg: 'bg-amber-50',
    icon: 'text-amber-600',
    value: 'text-amber-600',
    hint: 'text-amber-500',
  },
  rose: {
    border: 'hover:border-rose-200',
    iconBg: 'bg-rose-50',
    icon: 'text-rose-600',
    value: 'text-rose-600',
    hint: 'text-rose-500',
  },
  red: {
    border: 'hover:border-red-200',
    iconBg: 'bg-red-50',
    icon: 'text-red-600',
    value: 'text-red-600',
    hint: 'text-red-500',
  },
};
</script>

<template>
  <div
    class="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3 transition"
    :class="colorClasses[color].border"
  >
    <div
      class="p-2.5 rounded-xl shrink-0"
      :class="[colorClasses[color].iconBg, colorClasses[color].icon]"
    >
      <component :is="icon" class="w-5 h-5" />
    </div>
    <div class="min-w-0">
      <p class="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{{ label }}</p>
      <p class="text-lg font-black mt-0.5" :class="colorClasses[color].value">{{ value }}</p>
      <p
        class="text-[9px] mt-1"
        :class="color === 'indigo' ? 'text-slate-500' : 'font-semibold ' + colorClasses[color].hint"
      >
        {{ hint }}
      </p>
    </div>
  </div>
</template>
