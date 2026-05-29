<script setup lang="ts">
import { computed } from 'vue';
import { Modal } from 'ant-design-vue';
import { useHmiStore } from '../composables/useHmiStore';
import type { AlarmEvent } from '../domain/alarms';

const store = useHmiStore();

const rows = computed(() => store.alarms.value);

const columns = [
  { title: '级别', dataIndex: 'severity', key: 'severity', width: 80 },
  { title: '报警内容', dataIndex: 'message', key: 'message' },
  { title: '点位', dataIndex: 'pointName', key: 'pointName', width: 130 },
  { title: '当前值', dataIndex: 'value', key: 'value', width: 100 },
  { title: '阈值', dataIndex: 'threshold', key: 'threshold', width: 130 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 100 },
  { title: '发生时间', dataIndex: 'occurredAt', key: 'occurredAt', width: 180 },
  { title: '确认', key: 'action', width: 120 },
];

function confirmAck(record: AlarmEvent) {
  Modal.confirm({
    title: '确认该报警？',
    content: record.message,
    okText: '确认',
    cancelText: '取消',
    onOk: () => store.acknowledgeAlarm(record.id),
  });
}
</script>

<template>
  <div class="page-grid">
    <section class="panel">
      <div class="panel-header">
        <h2 class="panel-title">报警解析</h2>
        <a-space>
          <a-tag color="error">活动 {{ store.activeAlarms.value.length }}</a-tag>
          <a-tag color="warning">未确认 {{ store.unackedAlarms.value.length }}</a-tag>
          <a-button size="small" @click="store.triggerHighTempAlarm">制造测试报警</a-button>
        </a-space>
      </div>
      <div class="panel-body">
        <a-table row-key="id" :columns="columns" :data-source="rows" :pagination="{ pageSize: 10 }" size="small">
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'severity'">
              <a-tag :color="record.severity === '高' ? 'error' : 'warning'">{{ record.severity }}</a-tag>
            </template>
            <template v-else-if="column.key === 'status'">
              <a-tag :color="record.status === 'active' ? 'error' : 'success'">
                {{ record.status === 'active' ? '活动' : '已恢复' }}
              </a-tag>
            </template>
            <template v-else-if="column.key === 'occurredAt'">
              {{ new Date(record.occurredAt).toLocaleString() }}
            </template>
            <template v-else-if="column.key === 'action'">
              <a-button v-if="!record.acknowledgedAt" size="small" type="link" @click="confirmAck(record)">确认</a-button>
              <span v-else>{{ record.acknowledgedBy }}</span>
            </template>
          </template>
        </a-table>
      </div>
    </section>
  </div>
</template>
