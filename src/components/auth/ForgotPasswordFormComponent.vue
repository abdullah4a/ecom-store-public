<!-- Forgot Password Form using Quasar and Vue 3 Composition API -->

<template>
    <q-page class="flex flex-center">
        <q-card class="q-pa-md" style="width: 400px;">
        <q-card-section>
            <div class="text-h6">Forgot Password</div>
        </q-card-section>
    
        <q-card-section>
            <q-form @submit.prevent="onSubmit" ref="forgotPasswordForm">
            <q-input
                v-model="email"
                label="Email"
                type="email"
                :rules="[val => !!val || 'Email is required', val => /.+@.+\..+/.test(val) || 'Email must be valid']"
                outlined
                dense
                class="q-mb-md"
            />
            <q-btn type="submit" label="Send Reset Link" color="primary" class="full-width" />
            </q-form>
        </q-card-section>
    
        <q-card-actions align="right">
            <q-btn flat label="Back to Login" @click="onBackToLogin" />
        </q-card-actions>
        </q-card>
    </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { QForm, QInput, QBtn, QCard, QCardSection, QCardActions } from 'quasar';
const email = ref('');
const router = useRouter();
const forgotPasswordForm = ref<InstanceType<typeof QForm> | null>(null);
const onSubmit = () => {
  if (forgotPasswordForm.value?.validate()) {
    // Simulate sending reset link process
    console.log('Sending password reset link to', email.value);
    // Redirect to login page after sending reset link
    router.push('/login');
  }
};

const onBackToLogin = () => {
  router.push('/login');
};

</script>