<!-- Login Page using Quasar Framework -->

<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-md" style="width: 400px;">
      <q-card-section>
        <div class="text-h6">Login</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="onSubmit" ref="loginForm">
          <q-input
            v-model="email"
            label="Email"
            type="email"
            :rules="[val => !!val || 'Email is required', val => /.+@.+\..+/.test(val) || 'Email must be valid']"
            outlined
            dense
            class="q-mb-md"
          />
          <q-input
            v-model="password"
            label="Password"
            type="password"
            :rules="[val => !!val || 'Password is required']"
            outlined
            dense
            class="q-mb-md"
          />
          <q-btn type="submit" label="Login" color="primary" class="full-width" />
        </q-form>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Forgot Password?" @click="onForgotPassword" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { QForm } from 'quasar';

const email = ref('');
const password = ref('');
const router = useRouter();
const loginForm = ref<InstanceType<typeof QForm> | null>(null);
const onSubmit = () => {
  if (loginForm.value?.validate()) {
    // Simulate login process
    console.log('Logging in with', email.value, password.value);
    // Redirect to dashboard or home page after successful login
    router.push('/dashboard');
  }
};

const onForgotPassword = () => {
  // Handle forgot password logic
  console.log('Redirecting to forgot password page');
  // router.push('/forgot-password');
};
</script>