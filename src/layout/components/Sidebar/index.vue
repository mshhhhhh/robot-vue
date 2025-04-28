<template>
  <div :class="{ 'has-logo': sidebarLogo }">
    <!-- 顶部布局顶部 || 左侧布局左侧 -->

    <SidebarLogo v-if="sidebarLogo" :collapse="isSidebarCollapsed" />
    <el-scrollbar>
      <SidebarMenu :menu-list="permissionStore.routes" base-path="" />
    </el-scrollbar>

    <!-- 顶部布局导航 -->
    <!--      <NavbarRight v-if="isTopLayout" />-->
  </div>
</template>

<script setup lang="ts">
// import { LayoutEnum } from '@/enums/LayoutEnum'
import { useSettingsStore, usePermissionStore, useAppStore } from '@/store'
const appStore = useAppStore()
const settingsStore = useSettingsStore()
const permissionStore = usePermissionStore()
const sidebarLogo = computed(() => settingsStore.sidebarLogo)
const layout = computed(() => settingsStore.layout)
console.log('测试', permissionStore.routes)
// const isMixLayout = computed(() => layout.value === LayoutEnum.MIX)
// const isTopLayout = computed(() => layout.value === LayoutEnum.TOP)
const isSidebarCollapsed = computed(() => !appStore.sidebar.opened)
</script>

<style lang="scss" scoped>
.has-logo {
  .el-scrollbar {
    height: calc(100vh - $navbar-height);
  }
}
</style>
