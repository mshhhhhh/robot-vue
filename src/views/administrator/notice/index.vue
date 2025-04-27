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
      @operat-click="handleOperatClick"
      @filter-change="handleFilterChange"
    >
    </page-content>
  </div>
</template>

<script setup lang="ts">
import UserAPI from '@/api/user'
import usePage from '@/components/CURD/usePage'
import type { IObject, IOperatData } from '@/components/CURD/types'
import contentConfig from './config/content' //获取表格配置
import searchConfig from './config/search'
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
async function handleOperatClick(data: IOperatData) {
  console.log(data)
  // 重置密码
  if (data.name === 'reset_pwd') {
    ElMessageBox.prompt('请输入用户「' + data.row.username + '」的新密码', '重置密码', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
    }).then(({ value }) => {
      if (!value || value.length < 6) {
        ElMessage.warning('密码至少需要6位字符，请重新输入')
        return false
      }
      UserAPI.resetPassword(data.row.id, value).then(() => {
        ElMessage.success('密码重置成功，新密码是：' + value)
      })
    })
  } else if (data.name === 'detail') {
    // 禁用表单编辑
    editModalRef.value?.handleDisabled(true)
    // 打开抽屉
    editModalRef.value?.setModalVisible()
    // 修改抽屉标题
    // editModalConfig.drawer = { ...editModalConfig.drawer, title: '用户详情' }
    // 根据id获取数据进行填充
    const formData = await UserAPI.getFormData(data.row.id)
    // 设置表单数据
    editModalRef.value?.setFormData(formData)
  }
}
</script>

<style lang="less" scoped></style>
