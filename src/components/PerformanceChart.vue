<script setup lang="ts">
import { onMounted, onUnmounted, useTemplateRef } from 'vue';
import { Chart } from 'chart.js/auto';
import { PERFORMANCE_CHART_MOCK } from '@/mocks/customers';

const canvasRef = useTemplateRef<HTMLCanvasElement>('canvas');
let chartInstance: Chart | null = null;

onMounted(() => {
  if (!canvasRef.value) return;

  chartInstance = new Chart(canvasRef.value, {
    type: 'bar',
    data: {
      labels: PERFORMANCE_CHART_MOCK.labels,
      datasets: [
        {
          label: 'Revenues Forecast',
          data: PERFORMANCE_CHART_MOCK.revenueForecast,
          backgroundColor: 'rgba(79, 70, 229, 0.95)',
          borderRadius: 8,
          barThickness: 20,
        },
        {
          label: 'Incurred Receivables',
          data: PERFORMANCE_CHART_MOCK.incurredReceivables,
          backgroundColor: 'rgba(16, 185, 129, 0.95)',
          borderRadius: 8,
          barThickness: 20,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            font: { family: 'Inter', size: 10, weight: 'bold' },
            usePointStyle: true,
            boxWidth: 8,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { font: { family: 'Inter', size: 10 } },
        },
        y: {
          grid: { color: '#f1f5f9' },
          ticks: { font: { family: 'Inter', size: 10 } },
        },
      },
    },
  });
});

onUnmounted(() => {
  chartInstance?.destroy();
});
</script>

<template>
  <div class="h-64 relative">
    <canvas ref="canvas"></canvas>
  </div>
</template>
