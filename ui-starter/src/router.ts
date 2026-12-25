import { createRouter, createWebHistory } from 'vue-router';
import AppShell from '@/layouts/AppShell.vue';

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/login', component: () => import('@/pages/auth/Login.vue') },
        { path: '/register', component: () => import('@/pages/auth/Register.vue') },
        { path: '/forgot-password', component: () => import('@/pages/auth/ForgotPassword.vue') },
        {
            path: '/',
            component: AppShell,
            children: [
                { path: '', component: () => import('@/pages/Home.vue') },
                { path: 'items', component: () => import('@/pages/Items.vue') },
                { path: 'items/:id', component: () => import('@/pages/ItemShow.vue') },
                { path: 'activity', component: () => import('@/pages/Activity.vue') },
                { path: 'components', component: () => import('@/pages/Components.vue') },
                { path: 'settings', component: () => import('@/pages/Settings.vue') },
                { path: ':pathMatch(.*)*', component: () => import('@/pages/NotFound.vue') },
            ],
        },
    ],
});
