<template>
  <header class="border-b border-gray-200 bg-white">
    <div class="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
      <nav class="flex items-center gap-4">
        <RouterLink to="/" class="font-semibold text-gray-900!">Task Manager</RouterLink>
        <RouterLink to="/" class="text-gray-600!" active-class="text-blue-600!">Tasks</RouterLink>
        <RouterLink to="/profile" class="text-gray-600!" active-class="text-blue-600!">Profile</RouterLink>
      </nav>

      <div class="flex items-center gap-3">
        <span class="text-sm text-gray-600">
          <user-outlined /> {{ auth.user?.name }}
        </span>
        <a-button size="small" @click="onLogout">
          <template #icon><logout-outlined /></template>
          Logout
        </a-button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { RouterLink, useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { UserOutlined, LogoutOutlined } from "@ant-design/icons-vue";
import { useAuthStore } from "../stores/auth";

const auth = useAuthStore();
const router = useRouter();

function onLogout() {
  auth.logout();
  message.info("You have been logged out");
  router.push({ name: "login" });
}
</script>
