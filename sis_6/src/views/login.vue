<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <a-card title="Sign in" class="w-full max-w-sm">
      <a-form :model="form" layout="vertical" @finish="onSubmit">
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
          :rules="[{ required: true, message: 'Please enter your password' }]"
        >
          <a-input-password
            v-model:value="form.password"
            placeholder="Password"
          />
        </a-form-item>

        <a-alert
          v-if="error"
          :message="error"
          type="error"
          show-icon
          class="mb-4!"
        />

        <a-button
          type="primary"
          html-type="submit"
          block
          :loading="auth.loading"
        >
          Login
        </a-button>
      </a-form>

      <div class="mt-4 text-sm text-gray-500">
        No account? <RouterLink to="/register">Register</RouterLink>
      </div>
    </a-card>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { useAuthStore } from "../stores/auth";

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const form = reactive({ email: "", password: "" });
const error = ref("");

async function onSubmit() {
  error.value = "";
  try {
    await auth.login(form);
    message.success(`Welcome, ${auth.user.name}!`);
    router.push(route.query.redirect || "/");
  } catch (e) {
    error.value = e.message;
  }
}
</script>
