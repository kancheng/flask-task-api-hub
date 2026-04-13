<script setup>
import { onMounted, ref } from "vue";
import { api } from "../api.js";

const list = ref([]);
const error = ref("");
const msg = ref("");
const editing = ref(null);
const newName = ref("");
const editName = ref("");

async function load() {
  error.value = "";
  try {
    const r = await api.listCategories();
    list.value = r.data || [];
  } catch (e) {
    error.value = e.message || String(e);
  }
}

onMounted(load);

async function add() {
  const name = newName.value.trim();
  if (!name) return;
  msg.value = "";
  error.value = "";
  try {
    await api.createCategory(name);
    newName.value = "";
    msg.value = "已新增分類";
    await load();
  } catch (e) {
    error.value = e.message || String(e);
  }
}

function startEdit(c) {
  editing.value = c.id;
  editName.value = c.name;
}

async function saveEdit(id) {
  const name = editName.value.trim();
  if (!name) return;
  msg.value = "";
  error.value = "";
  try {
    await api.updateCategory(id, name);
    editing.value = null;
    msg.value = "已更新";
    await load();
  } catch (e) {
    error.value = e.message || String(e);
  }
}

async function remove(id) {
  if (!confirm("確定刪除此分類？（關聯任務的 category 會設為空）")) return;
  msg.value = "";
  error.value = "";
  try {
    await api.deleteCategory(id);
    msg.value = "已刪除";
    await load();
  } catch (e) {
    error.value = e.message || String(e);
  }
}
</script>

<template>
  <div>
    <h1>分類管理</h1>
    <div v-if="msg" class="msg msg-ok">{{ msg }}</div>
    <div v-if="error" class="msg msg-err">{{ error }}</div>
    <div class="card">
      <h2 style="margin-top: 0; font-size: 1rem">新增分類</h2>
      <div class="row">
        <label>
          名稱
          <input v-model="newName" @keyup.enter="add" />
        </label>
        <button type="button" class="btn btn-primary" @click="add">新增</button>
      </div>
    </div>
    <div class="card" style="overflow-x: auto">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>名稱</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in list" :key="c.id">
            <td>{{ c.id }}</td>
            <td>
              <template v-if="editing === c.id">
                <input v-model="editName" @keyup.enter="saveEdit(c.id)" />
              </template>
              <template v-else>{{ c.name }}</template>
            </td>
            <td>
              <template v-if="editing === c.id">
                <button type="button" class="btn btn-primary" @click="saveEdit(c.id)">
                  儲存
                </button>
                <button
                  type="button"
                  class="btn"
                  @click="editing = null"
                  style="margin-left: 0.35rem"
                >
                  取消
                </button>
              </template>
              <template v-else>
                <button type="button" class="btn btn-link" @click="startEdit(c)">
                  編輯
                </button>
                <button type="button" class="btn btn-danger" @click="remove(c.id)">
                  刪除
                </button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
