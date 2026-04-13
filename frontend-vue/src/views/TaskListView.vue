<script setup>
import { onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { api } from "../api.js";

const tasks = ref([]);
const categories = ref([]);
const filters = ref({ status: "", priority: "", category_id: "" });
const error = ref("");
const msg = ref("");

const labels = {
  low: "低",
  medium: "中",
  high: "高",
  pending: "待處理",
  in_progress: "進行中",
  completed: "已完成",
};

async function load() {
  error.value = "";
  try {
    const [tc, cc] = await Promise.all([
      api.listTasks({
        status: filters.value.status || undefined,
        priority: filters.value.priority || undefined,
        category_id: filters.value.category_id || undefined,
      }),
      api.listCategories(),
    ]);
    tasks.value = tc.data || [];
    categories.value = cc.data || [];
  } catch (e) {
    error.value = e.message || String(e);
  }
}

onMounted(load);

async function remove(id) {
  if (!confirm("確定刪除此任務？")) return;
  msg.value = "";
  error.value = "";
  try {
    await api.deleteTask(id);
    msg.value = "已刪除";
    await load();
  } catch (e) {
    error.value = e.message || String(e);
  }
}
</script>

<template>
  <div>
    <h1>任務列表</h1>
    <div v-if="msg" class="msg msg-ok">{{ msg }}</div>
    <div v-if="error" class="msg msg-err">{{ error }}</div>
    <div class="card">
      <h2 style="margin-top: 0; font-size: 1rem">篩選</h2>
      <div class="row">
        <label>
          狀態
          <select v-model="filters.status" @change="load">
            <option value="">全部</option>
            <option value="pending">待處理</option>
            <option value="in_progress">進行中</option>
            <option value="completed">已完成</option>
          </select>
        </label>
        <label>
          優先級
          <select v-model="filters.priority" @change="load">
            <option value="">全部</option>
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </label>
        <label>
          分類
          <select v-model="filters.category_id" @change="load">
            <option value="">全部</option>
            <option v-for="c in categories" :key="c.id" :value="String(c.id)">
              {{ c.name }}
            </option>
          </select>
        </label>
        <RouterLink class="btn btn-primary" to="/tasks/new">新增任務</RouterLink>
      </div>
    </div>
    <div class="card" style="overflow-x: auto">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>標題</th>
            <th>分類</th>
            <th>優先級</th>
            <th>狀態</th>
            <th>截止日</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in tasks" :key="t.id">
            <td>{{ t.id }}</td>
            <td>{{ t.title }}</td>
            <td>{{ t.category_name || "—" }}</td>
            <td>{{ labels[t.priority] || t.priority }}</td>
            <td>{{ labels[t.status] || t.status }}</td>
            <td>{{ t.due_date || "—" }}</td>
            <td>
              <RouterLink class="btn btn-link" :to="`/tasks/${t.id}/edit`"
                >編輯</RouterLink
              >
              <button type="button" class="btn btn-danger" @click="remove(t.id)">
                刪除
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="!tasks.length" style="color: #8b949e; margin: 0.5rem 0 0">
        尚無任務
      </p>
    </div>
  </div>
</template>
