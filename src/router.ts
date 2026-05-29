import { createRouter, createWebHistory } from 'vue-router';
import MainView from './views/MainView.vue';
import ParametersView from './views/ParametersView.vue';
import AlarmsView from './views/AlarmsView.vue';
import TrendsView from './views/TrendsView.vue';
import RuntimeView from './views/RuntimeView.vue';
import PowerView from './views/PowerView.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/main' },
    { path: '/main', name: 'main', component: MainView },
    { path: '/parameters', name: 'parameters', component: ParametersView },
    { path: '/alarms', name: 'alarms', component: AlarmsView },
    { path: '/trends', name: 'trends', component: TrendsView },
    { path: '/runtime', name: 'runtime', component: RuntimeView },
    { path: '/power', name: 'power', component: PowerView },
  ],
});
