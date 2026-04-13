import { createRouter, createWebHistory } from "vue-router";
import DashboardView from "./views/DashboardView.vue";
import TaskListView from "./views/TaskListView.vue";
import TaskFormView from "./views/TaskFormView.vue";
import CategoryListView from "./views/CategoryListView.vue";

const routes = [
  { path: "/", name: "dashboard", component: DashboardView },
  { path: "/tasks", name: "tasks", component: TaskListView },
  { path: "/tasks/new", name: "task-new", component: TaskFormView },
  { path: "/tasks/:id/edit", name: "task-edit", component: TaskFormView },
  { path: "/categories", name: "categories", component: CategoryListView },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
