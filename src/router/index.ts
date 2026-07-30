import { createRouter, createWebHistory } from 'vue-router';
import AppLayout from '@/layouts/AppLayout.vue';
import DashboardView from '@/views/DashboardView.vue';
import CustomersView from '@/views/CustomersView.vue';
import CreditView from '@/views/CreditView.vue';
import SettingsView from '@/views/SettingsView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: AppLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: DashboardView,
          meta: { title: 'Dashboard Overview' },
        },
        {
          path: 'customers',
          name: 'customers',
          component: CustomersView,
          meta: { title: 'Customer Directory' },
        },
        {
          path: 'credit',
          name: 'credit',
          component: CreditView,
          meta: { title: 'Credit Monitoring' },
        },
        {
          path: 'settings',
          name: 'settings',
          component: SettingsView,
          meta: { title: 'Global Rules' },
        },
      ],
    },
  ],
});

export default router;
