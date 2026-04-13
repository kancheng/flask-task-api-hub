<script setup>
import { computed, onMounted, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { api } from "../api.js";

const route = useRoute();
const router = useRouter();
const isEdit = computed(() => !!route.params.id);

const categories = ref([]);
const error = ref("");
const msg = ref("");

const form = ref({
  title: "",
  description: "",
  category_id: "",
  priority: "medium",
  status: "pending",
  due_date: "",
});

onMounted(async () => {
  try {
    const c = await api.listCategories();
    categories.value = c.data || [];
    if (isEdit.value) {
      const r = await api.getTask(route.params.id);
      const t = r.data;
      form.value = {
        title: t.title || "",
        description: t.description || "",
        category_id: t.category_id != null ? String(t.category_id) : "",
        priority: t.priority || "medium",
        status: t.status || "pending",
        due_date: t.due_date || "",
      };
    }
  } catch (e) {
    error.value = e.message || String(e);
  }
});

function bodyFromForm() {
  return {
    title: form.value.title.trim(),
    description: form.value.description.trim() || null,
    category_id: form.value.category_id ? Number(form.value.category_id) : null,
    priority: form.value.priority,
    status: form.value.status,
    due_date: form.value.due_date || null,
  };
}

async function submit() {
  error.value = "";
  msg.value = "";
  try {
    if (isEdit.value) {
      await api.updateTask(route.params.id, bodyFromForm());
      msg.value = "已更新";
    } else {
      await api.createTask(bodyFromForm());
      msg.value = "已建立";
    }
    setTimeout(() => router.push("/tasks"), 600);
  } catch (e) {
    error.value = e.message || String(e);
  }
}
</script>

<template>
  <div>
    <h1>{{ isEdit ? "編輯任務" : "新增任務" }}</h1>
    <div v-if="msg" class="msg msg-ok">{{ msg }}</div>
    <div v-if="error" class="msg msg-err">{{ error }}</div>
    <form class="card" @submit.prevent="submit">
      <div class="row" style="flex-direction: column; align-items: stretch">
        <label>
          任務名稱
          <input v-model="form.title" required />
        </label>
        <label>
          描述
          <textarea v-model="form.description" />
        </label>
        <label>
          分類
          <select v-model="form.category_id">
            <option value="">（無）</option>
            <option v-for="c in categories" :key="c.id" :value="String(c.id)">
              {{ c.name }}
            </option>
          </select>
        </label>
        <label>
          優先級
          <select v-model="form.priority">
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </label>
        <label>
          狀態
          <select v-model="form.status">
            <option value="pending">待處理</option>
            <option value="in_progress">進行中</option>
            <option value="completed">已完成</option>
          </select>
        </label>
        <label>
          截止日期
          <input v-model="form.due_date" type="date" />
        </label>
      </div>
      <button type="submit" class="btn btn-primary">儲存</button>
      <RouterLink class="btn" to="/tasks" style="margin-left: 0.5rem"
        >返回列表</RouterLink
      >
    </form>
  </div>
</template>
