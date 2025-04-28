<template>
  <div>
    <!-- 搜索组件 -->
    <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />
    <!-- 表格组件 -->
    <page-content
      ref="contentRef"
      :content-config="contentConfig"
      @export-click="handleExportClick"
      @search-click="handleSearchClick"
      @filter-change="handleFilterChange"
      @toolbar-click="handleToolbar"
    >
      <!-- 状态插槽 -->
      <template #status="scope">
        <el-tag :type="scope.row[scope.prop] == 1 ? 'success' : 'info'">
          {{ scope.row[scope.prop] == 1 ? '启用' : '禁用' }}
        </el-tag>
      </template>
      <!-- 性别插槽 -->
      <template #gender="scope">
        {{ scope.row[scope.prop] === 1 ? '男' : '女' }}
        <!-- <DictLabel v-model="scope.row[scope.prop]" code="gender" /> -->
      </template>
      <!-- 手机号插槽 -->
      <template #mobile="scope">
        <el-text>{{ scope.row[scope.prop] }}</el-text>
        <copy-button
          v-if="scope.row[scope.prop]"
          :text="scope.row[scope.prop]"
          style="margin-left: 2px"
        />
      </template>
    </page-content>
    <!-- 编辑 -->
    <page-modal
      ref="editModalRef"
      :modal-config="editModalConfig"
      @submit-click="handleSubmitClick"
    >
      <template #gender="scope">
        <Dict v-model="scope.formData[scope.prop]" code="gender" v-bind="scope.attrs" />
      </template>
    </page-modal>
  </div>
</template>

<script setup lang="ts">
import TaskAPI from '@/api/task'
import usePage from '@/components/CURD/usePage'
import type { IObject, IOperatData } from '@/components/CURD/types'
import contentConfig from './config/content' //获取表格配置
import searchConfig from './config/search'
import editModalConfig from './config/edit'
const {
  searchRef,
  contentRef,
  editModalRef,
  handleQueryClick,
  handleResetClick,
  handleExportClick,
  handleSearchClick,
  handleSubmitClick,
  handleFilterChange,
} = usePage()

// 其他操作列
const handleToolbar = (name: string) => {}
</script>

<style lang="less" scoped></style>
