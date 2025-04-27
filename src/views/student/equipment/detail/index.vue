<template>
  <div>
    <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />
    <page-content
      ref="contentRef"
      :content-config="contentConfig"
      @add-click="handleAddClick"
      @export-click="handleExportClick"
      @search-click="handleSearchClick"
      @operat-click="handleOperatClick"
      @filter-change="handleFilterChange"
    >
      <!-- 状态插槽 -->
      <template #status="scope">
        <el-tag :type="scope.row[scope.prop] == 1 ? 'success' : 'info'">
          {{ scope.row[scope.prop] == true ? '是' : '否' }}
        </el-tag>
      </template>
    </page-content>

    <!-- 编辑 -->
    <page-modal
      ref="editModalRef"
      :modal-config="editModalConfig"
      @submit-click="handleSubmitClick"
    >
    </page-modal>
  </div>
</template>

<script setup lang="ts">
import usePage from '@/components/CURD/usePage'
import type { IObject, IOperatData } from '@/components/CURD/types'
import ResourceAPI from '@/api/equipment'
import contentConfig from './config/content' //获取表格配置
import searchConfig from './config/search'
import editModalConfig from './config/edit'
// import addModalConfig from './config/add'
const {
  searchRef,
  contentRef,
  addModalRef,
  editModalRef,
  handleQueryClick,
  handleResetClick,
  handleExportClick,
  handleSearchClick,
  handleFilterChange,
  handleSubmitClick,
} = usePage()
// 新增
async function handleAddClick() {
  addModalRef.value?.setModalVisible()
}
// 编辑
// async function handleEditClick(row: IObject) {
//   editModalRef.value?.handleDisabled(false)
//   editModalRef.value?.setModalVisible()
//   // 根据id获取数据进行填充
//   const data = await ResourceAPI.getForm(row.id)
//   console.log('编辑', row, data)
//   editModalRef.value?.setFormData(data)
// }
// 借用设备
const handleOperatClick = (data: IOperatData) => {
  console.log('借用index设备', data.row)
  editModalRef.value?.handleDisabled(false)
  editModalRef.value?.setModalVisible()
  // 根据id获取数据进行填充
  // const data = await ResourceAPI.getForm(row.id)
  // console.log('编辑', row, data)
  editModalRef.value?.setFormData(data.row)
}
// const handleSubmitClick = (row: IObject) => {
//   console.log('提交', row)
//   // editModalRef.value?.handleDisabled(true)
//   // editModalRef.value?.setModalVisible()
// }
</script>

<style lang="less" scoped></style>
