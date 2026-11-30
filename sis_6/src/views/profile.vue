<template>
  <main class="p-6 max-w-4xl mx-auto w-full my-10">
    <a-card title="Profile">
      <a-descriptions :column="1" bordered size="small">
        <a-descriptions-item label="Name">{{ auth.user?.name }}</a-descriptions-item>
        <a-descriptions-item label="Email">{{ auth.user?.email }}</a-descriptions-item>
        <a-descriptions-item label="Token expires">{{ expires }}</a-descriptions-item>
        <a-descriptions-item label="Token (localStorage)">
          <code class="break-all text-xs">{{ auth.token }}</code>
        </a-descriptions-item>
      </a-descriptions>
    </a-card>
  </main>
</template>

<script setup>
import { computed } from "vue";
import { useAuthStore } from "../stores/auth";
import { decodeToken } from "../api/auth";

const auth = useAuthStore();

const expires = computed(() => {
  const payload = auth.token && decodeToken(auth.token);
  return payload ? new Date(payload.exp).toLocaleString() : "-";
});
</script>
