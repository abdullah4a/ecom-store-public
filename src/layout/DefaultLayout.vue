<template>
    <q-layout view="hHh lpR fFf" class="bg-grey-2">
        <TopNavBar @toggle-left-drawer="toggleLeftDrawer" />
        <SideMenuBar v-model="leftDrawerOpen" />
        <q-page-container>
        <router-view />
        </q-page-container>
        <FooterBar />
    </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TopNavBar from '../components/nav/TopNavBar.vue'
import SideMenuBar from '../components/nav/SideMenuBar.vue'
import FooterBar from '../components/footer/MainFooter.vue'

import { QLayout, QPageContainer } from 'quasar'


const leftDrawerOpen = ref(true)

const toggleLeftDrawer = (value: boolean) => {
  leftDrawerOpen.value = value

}

</script>
<style scoped>

</style>