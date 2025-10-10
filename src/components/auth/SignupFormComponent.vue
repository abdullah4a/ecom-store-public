<!-- Sign Up Page using Quasar Framework -->

<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-md" style="width: 400px;">
      <q-card-section>
        <div class="text-h6">Sign Up</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="onSubmit" ref="signUpForm">
          <q-input
            v-model="username"
            label="Username"
            :rules="[val => !!val || 'Username is required']"
            outlined
            dense
            class="q-mb-md"
          />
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
            :rules="[val => !!val || 'Password is required', val => val.length >= 6 || 'Password must be at least 6 characters']"
            outlined
            dense
            class="q-mb-md"
          />
          <q-btn type="submit" label="Sign Up" color="primary" class="full-width" />
        </q-form>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Already have an account? Login" @click="onGoToLogin" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { QForm } from 'quasar';
const username = ref('');
const email = ref('');
const password = ref('');
const router = useRouter();
const signUpForm = ref<InstanceType<typeof QForm> | null>(null);
const onSubmit = () => {
  if (signUpForm.value?.validate()) {
    // Simulate sign-up process
    console.log('Signing up with', username.value, email.value, password.value);
    // Redirect to welcome or dashboard page after successful sign-up
    router.push('/welcome');
  }
};
const onGoToLogin = () => {
  // Redirect to login page
  router.push('/login');
};
</script>