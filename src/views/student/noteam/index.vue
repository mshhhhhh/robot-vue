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
  <el-dialog v-model="dialogTableVisible" title="成员信息" width="800" :before-close="handleClose">
    <el-table :data="gridData">
      <el-table-column property="name" label="姓名" />
      <el-table-column property="gender" label="性别">
        <template #default="scope">
          <span>
            {{ scope.row.gender ? '男' : '女' }}
          </span>
        </template>
      </el-table-column>
      <el-table-column property="mobile" label="手机号" />
      <el-table-column property="address" label="邮箱" />
      <el-table-column property="institute" label="学院" />
      <el-table-column property="major" label="专业" />
      <el-table-column property="grade" label="班级" />
    </el-table>
  </el-dialog>
</template>

<script setup lang="ts">
import UserAPI from '@/api/user'
import ApproveAPI from '@/api/approve'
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
const dialogTableVisible = ref(false)
const gridData = ref([])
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
  if (data.name === 'jiaru') {
    ElMessageBox.confirm('确定要加入 这个团队吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await ApproveAPI.startForm({
          teacherId: data.row.id,
          type: 1,
          applyReason: '加入团队',
        })
        ElMessage({
          type: 'success',
          message: ' 加入团队申请已提交',
        })
      })
      .catch(() => {})
  }
  if (data.name === 'kan') {
    dialogTableVisible.value = true
    gridData.value = data.row.members
    console.log(data.row.members)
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
    await UserAPI.quitTeam()
    ElMessage({
      type: 'success',
      message: ' 退出成功',
    })
  })
}
const handleClose = () => {
  dialogTableVisible.value = false
}
</script>

<style lang="less" scoped></style>
