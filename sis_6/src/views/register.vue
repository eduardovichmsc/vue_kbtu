<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <a-card title="Create account" class="w-full max-w-sm">
      <a-form :model="form" layout="vertical" @finish="onSubmit">
        <a-form-item
          label="Name"
          name="name"
          :rules="[{ required: true, message: 'Please enter your name' }]"
        >
          <a-input v-model:value="form.name" placeholder="Your name" />
        </a-form-item>

        <a-form-item
          label="Email"
          name="email"
          :rules="[
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Invalid email' },
          ]"
        >
          <a-input v-model:value="form.email" placeholder="you@example.com" />
        </a-form-item>

        <a-form-item
          label="Password"
          name="password"
          :rules="[
            { required: true, message: 'Please enter a password' },
            { min: 6, message: 'At least 6 characters' },
          ]"
        >
          <a-input-password v-model:value="form.password" placeholder="Password" />
        </a-form-item>

        <a-alert v-if="error" :message="error" type="error" show-icon class="mb-4!" />

        <a-button type="primary" html-type="submit" block :loading="auth.loading">
          Register
        </a-button>
      </a-form>

      <div class="mt-4 text-sm text-gray-500">
        Already have an account? <RouterLink to="/login">Login</RouterLink>
      </div>
    </a-card>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { useAuthStore } from "../stores/auth";

const auth = useAuthStore();
const router = useRouter();

const form = reactive({ name: "", email: "", password: "" });
const error = ref("");

async function onSubmit() {
  error.value = "";
  try {
    await auth.register(form);
    message.success("Account created");
    router.push("/");
  } catch (e) {
    error.value = e.message;
  }
}
</script>
