<script setup lang="ts">
import { Modal } from 'ant-design-vue';
import MetricCard from '../components/hmi/MetricCard.vue';
import { useHmiStore } from '../composables/useHmiStore';

const store = useHmiStore();
const runtimeIds = ['runtime.hp', 'runtime.circulationPump', 'runtime.supplyPump', 'runtime.startCount'];

function confirmReset() {
  Modal.confirm({
    title: '确认清零累计时间？',
    content: '当前为模拟清零，会记录操作日志，不影响真实设备。',
    okText: '清零',
    cancelText: '取消',
    onOk: store.resetRuntime,
  });
}
</script>

<template>
  <div class="page-grid">
    <section class="panel">
      <div class="panel-header">
        <h2 class="panel-title">累计时间</h2>
        <a-button danger @click="confirmReset">清零</a-button>
      </div>
      <div class="panel-body">
        <div class="metric-grid">
          <MetricCard v-for="id in runtimeIds" :key="id" :point="store.point(id)" accent="green" />
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2 class="panel-title">清零审计</h2>
      </div>
      <div class="panel-body">
        <a-list size="small" :data-source="store.operations.value">
          <template #renderItem="{ item }">
            <a-list-item>
              <a-list-item-meta :title="`${item.action} / ${item.operator}`" :description="`${new Date(item.createdAt).toLocaleString()} - ${item.note}`" />
            </a-list-item>
          </template>
        </a-list>
      </div>
    </section>
  </div>
</template>
