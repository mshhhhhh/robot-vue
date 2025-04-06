<template>
  <!-- 搜索组件 -->
  <page-search
    ref="searchRef"
    :search-config="searchConfig"
    @query-click="handleQueryClick"
    @reset-click="handleResetClick"
  />
  <div class="approve-page">
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane label="全部" name="first">
        <el-card>
          <template #header>
            <div class="card-header">
              <span> <el-tag type="primary" size="large">待审批</el-tag></span>
            </div>
          </template>
          <div class="content">
            <div class="left"><img src="" alt="" /></div>
            <div class="right"></div>
          </div>
          <template #footer>
            <el-button type="success" plain>同意</el-button>
            <el-button type="danger" plain>拒绝</el-button>
            <el-button type="primary" plain>详情</el-button></template
          >
        </el-card>
      </el-tab-pane>
      <el-tab-pane label="待审批" name="second">Config</el-tab-pane>
      <el-tab-pane label="已通过" name="third">Role</el-tab-pane>
      <el-tab-pane label="已拒绝" name="fourth">Task</el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import type { TabsPaneContext } from 'element-plus'
import usePage from '@/components/CURD/usePage'
import searchConfig from './config/search'
const { searchRef, handleQueryClick, handleResetClick } = usePage()
const activeName = ref('first')

const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event)
}
</script>

<style lang="scss" scoped>
* {
  box-sizing: border-box;
}
:deep(.el-card__header) {
  padding: 10px !important;
}
:deep(.el-card__footer) {
  padding: 10px !important;
}
.approve-page {
  margin: 20px;
  padding: 10px;
  background-color: #fff;
  .content {
    display: flex;
    width: 100%;
    height: 100px;
    background-color: red;
    img {
      width: 20%;
      height: 100%;
    }
    .right {
      width: 80%;
      height: 100%;
      background-color: #fff;
    }
  }
}
</style>
