<script setup>
import { onMounted, ref } from "vue";
import { api } from "../api.js";

const stats = ref(null);
const error = ref("");

onMounted(async () => {
  try {
    const r = await api.stats();
    stats.value = r.data;
  } catch (e) {
    error.value = e.message || String(e);
  }
});
</script>

<template>
  <div>
    <h1>儀表板</h1>
    <p class="hint">任務統計（串接 GET /api/tasks/stats）</p>
    <div v-if="error" class="msg msg-err">{{ error }}</div>
    <div v-else-if="!stats" class="msg">載入中…</div>
    <div v-else class="stats">
      <div class="stat">
        <strong>{{ stats.total }}</strong>
        <span>任務總數</span>
      </div>
      <div class="stat">
        <strong>{{ stats.pending }}</strong>
        <span>待處理</span>
      </div>
      <div class="stat">
        <strong>{{ stats.in_progress }}</strong>
        <span>進行中</span>
      </div>
      <div class="stat">
        <strong>{{ stats.completed }}</strong>
        <span>已完成</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hint {
  color: #8b949e;
  font-size: 0.9rem;
  margin: 0 0 1rem;
}
</style>
