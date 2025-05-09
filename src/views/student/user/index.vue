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
      @toolbar-click="handleToolbarClick"
      @edit-click="handleEditClick"
      @export-click="handleExportClick"
      @search-click="handleSearchClick"
      @operat-click="handleOperatClick"
      @filter-change="handleFilterChange"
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
import UserAPI from '@/api/user'
import usePage from '@/components/CURD/usePage'
import type { IObject, IOperatData } from '@/components/CURD/types'
import contentConfig from './config/content' //获取表格配置
import searchConfig from './config/search'
import editModalConfig from './config/edit'
// import router from '@/router'
import { useRouter } from 'vue-router'
import { set } from 'nprogress'
const router = useRouter()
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

// 编辑
async function handleEditClick(row: IObject) {
  editModalRef.value?.handleDisabled(false)
  editModalRef.value?.setModalVisible()
  // 加载部门下拉数据源
  // editModalConfig.formItems[2]!.attrs!.data = await DeptAPI.getOptions();
  // 加载角色下拉数据源
  // editModalConfig.formItems[4]!.options = await RoleAPI.getOptions();
  // 根据id获取数据进行填充
  const data = await UserAPI.getFormData(row.id)
  editModalRef.value?.setFormData(data)
}

// 其他操作列
async function handleOperatClick(data: IOperatData) {
  if (data.name === 'detail') {
    // 禁用表单编辑
    editModalRef.value?.handleDisabled(true)
    // 打开抽屉
    editModalRef.value?.setModalVisible()
    // 修改抽屉标题
    editModalConfig.drawer = { ...editModalConfig.drawer, title: '用户详情' }
    // 根据id获取数据进行填充
    const formData = await UserAPI.getFormData(data.row.id)
    // 设置表单数据
    editModalRef.value?.setFormData(formData)
  }
}
// 左侧操作栏
const handleToolbarClick = (name: string) => {
  console.log(name)
  // 退出团队
  ElMessageBox.confirm('确定要退出该团队吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await UserAPI.quitTeam().then(() => {
      ElMessage({
        type: 'success',
        message: ' 退出成功',
      })
      localStorage.removeItem('access_token')
      setTimeout(() => {
        router.push('/login')
      }, 500)
    })
  })
}
</script>

<style lang="less" scoped></style>
