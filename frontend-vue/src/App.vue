<script setup>
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <div class="layout">
    <header class="header">
      <strong class="brand">DevTask Hub</strong>
      <nav class="nav">
        <RouterLink to="/">儀表板</RouterLink>
        <RouterLink to="/tasks">任務列表</RouterLink>
        <RouterLink to="/tasks/new">新增任務</RouterLink>
        <RouterLink to="/categories">分類管理</RouterLink>
      </nav>
    </header>
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #0f1419;
  color: #e6edf3;
}
.header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0.75rem 1.25rem;
  border-bottom: 1px solid #30363d;
  background: #161b22;
}
.brand {
  font-size: 1.1rem;
  color: #58a6ff;
}
.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.nav a {
  color: #8b949e;
  text-decoration: none;
  font-size: 0.9rem;
}
.nav a.router-link-active {
  color: #58a6ff;
}
.main {
  flex: 1;
  padding: 1.25rem;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}
</style>
