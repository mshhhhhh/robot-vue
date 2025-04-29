<template>
  <div class="user-profile">
    <div style="width: 80%">
      <el-descriptions direction="vertical" border style="margin-top: 20px" :column="4">
        <el-descriptions-item :rowspan="3" :width="140" label="头像" align="center">
          <el-image style="width: 100px; height: 100px" :src="userInfo.avatar" />
        </el-descriptions-item>
        <el-descriptions-item label="学号/工号">{{ userInfo.username }}</el-descriptions-item>
        <el-descriptions-item label="姓名">{{ userInfo.name }}</el-descriptions-item>
        <el-descriptions-item label="性别">{{
          userInfo.gender === 1 ? '男' : '女'
        }}</el-descriptions-item>
        <el-descriptions-item label="负责教师">
          <el-tag size="small">{{ userInfo.teacherName || '-' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="手机号">
          <el-tag size="small">{{ userInfo.mobile || '-' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="邮箱">
          <el-tag size="small">{{ userInfo.email || '-' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="学院">
          <el-tag size="small">{{ userInfo.institute || '-' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="专业">
          <el-tag size="small">{{ userInfo.major || '-' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="班级">
          <el-tag size="small">{{ userInfo.grade || '-' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="个人简介">
          {{ userInfo.introduction || '-' }}
        </el-descriptions-item>
      </el-descriptions>
      <el-button type="primary" style="width: 100%" @click="handleEditClick">修改资料</el-button>
    </div>
  </div>
  <page-modal ref="editModalRef" :modal-config="editModalConfig" @submit-click="handleSubmitClick">
    <template #gender="scope">
      <Dict v-model="scope.formData[scope.prop]" code="gender" v-bind="scope.attrs" />
    </template>
  </page-modal>
</template>

<script lang="ts" setup>
import UserAPI from '@/api/user'
import { useUserStore } from '@/store'
import editModalConfig from './config/edit'
import usePage from '@/components/CURD/usePage'
const { editModalRef, handleSubmitClick } = usePage()
const userStore = useUserStore()
const userInfo = ref({})

const getInfo = async () => {
  userInfo.value = await UserAPI.getProfileInfo(userStore.userInfo.userId)
  console.log(userInfo.value)
}
getInfo()
const handleEditClick = async () => {
  editModalRef.value?.setModalVisible()
  const data = await UserAPI.getProfileInfo(userStore.userInfo.userId)
  editModalRef.value?.setFormData(data)
}
</script>
<style scoped lang="scss">
.user-profile {
  width: 100%;
  height: 720px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
