<template>
  <!-- 搜索组件 -->
  <page-search
    ref="searchRef"
    :search-config="searchConfig"
    @query-click="handleQueryClick"
    @reset-click="handleResetClick"
  />
  <div class="approve-page">
    <el-tabs v-model="activeName" class="demo-tabs">
      <el-tab-pane
        :label="item.label"
        :name="item.value"
        v-for="(item, index) in tabsList"
        :key="index"
      >
        <el-card
          shadow="always"
          v-for="(item, index) in data.dataList"
          :key="index"
          v-if="data.dataList.length"
          style="margin-bottom: 10px"
        >
          <div class="card-header">{{ formatStatus(item.status) }}</div>
          <div class="content">
            <el-popover placement="right" :width="400">
              <template #reference>
                <div class="left">
                  <img :src="item.avatar" alt="" />
                </div>
              </template>
              <el-descriptions :column="2">
                <el-descriptions-item label="姓名">{{ item.name }}</el-descriptions-item>
                <el-descriptions-item label="手机号">{{ item.mobile }}</el-descriptions-item>
                <el-descriptions-item label="负责教师">{{ item.teacherName }}</el-descriptions-item>
                <el-descriptions-item label="学号">
                  <el-tag size="small">{{ item.username }}</el-tag>
                </el-descriptions-item>
              </el-descriptions>
            </el-popover>
            <div class="right">
              <el-descriptions :title="item.title" :column="4">
                <template #extra>
                  <el-button
                    type="success"
                    plain
                    @click="handleApprove(item.id)"
                    :disabled="item.status !== 0"
                    >同意</el-button
                  >
                  <el-button
                    type="danger"
                    plain
                    @click="handleReject(item.id)"
                    :disabled="item.status !== 0"
                    >拒绝</el-button
                  >
                </template>
                <el-descriptions-item label="申请时间">{{ item.createTime }}</el-descriptions-item>
                <el-descriptions-item label="借用天数">{{ item.days }}</el-descriptions-item>
                <el-descriptions-item label="借用设备名称">{{
                  item.resourceName
                }}</el-descriptions-item>
                <el-descriptions-item label="借用设备总数">
                  <el-tag size="small">{{ item.num }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="申请说明">
                  {{ item.applyReason }}
                </el-descriptions-item>
              </el-descriptions>
            </div>
          </div>
        </el-card>
        <el-pagination
          v-if="data.dataList.length"
          v-model:current-page="data.pageNum"
          v-model:page-size="data.pageSize"
          class="mt-[20px] m-[10px]"
          background
          layout=" ->,total, prev, pager, next, jumper"
          :total="data.total"
          @current-change="handleCurrentChange"
        />
        <el-empty description="无数据" v-else style="height: calc(100vh - 300px)" />
      </el-tab-pane>
    </el-tabs>
  </div>
  <el-dialog v-model="dialogFormVisible" title="删除" width="500" :before-close="handleClose">
    <el-input v-model="data.textarea" :rows="2" type="textarea" placeholder="请输入拒绝理由" />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handelDelect"> 确定 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import usePage from '@/components/CURD/usePage'
import searchConfig from './config/search'
import ApproveAPI from '@/api/approve'
const { searchRef } = usePage()
const activeName = ref('')
const dialogFormVisible = ref(false)
const approveId = ref(0)
const data = reactive({
  pageNum: 1,
  pageSize: 10,
  total: 0,
  dataList: [],
  textarea: '',
})

const tabsList = [
  { value: '', label: '全部' },
  { value: '0', label: '待审批' },
  { value: '1', label: '已通过' },
  { value: '2', label: '已拒绝' },
]
const statusMap = {
  '0': '待审批',
  '1': '已通过',
  '2': '已拒绝',
}
// 分页
const handleCurrentChange = (currentPage: number) => {
  getList(currentPage)
}
const formatStatus = (status: string | number) => {
  return statusMap[status] || '未知状态'
}
const handleQueryClick = (queryParams) => {
  getList(queryParams)
}
watch(activeName, (val) => {
  console.log('切换后 activeName 变成：', val)
  getList('')
})
const getList = async (val) => {
  let params = {
    status: activeName.value,
    flag: 0,
    pageNum: data.pageNum,
    pageSize: data.pageSize,
    ...val,
  }
  const res = await ApproveAPI.getPage(params)
  data.dataList = res.list
  data.total = res.total
}
const handleResetClick = () => {
  activeName.value = ''
  getList('')
}
const handleApprove = (id) => {
  ElMessageBox.confirm('确定同意该申请？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await ApproveAPI.approveForm(id)
      .then(() => {
        ElMessage({
          type: 'success',
          message: '审批通过成功',
        })
        getList('')
      })
      .catch(() => {
        ElMessage({
          type: 'info',
          message: '审批通过失败',
        })
      })
  })
}
const handleClose = () => {
  dialogFormVisible.value = false
}
const handelDelect = async () => {
  await ApproveAPI.refuseForm(approveId.value, data.textarea)
    .then(() => {
      dialogFormVisible.value = false
      data.textarea = ''
      ElMessage({
        type: 'success',
        message: '审批拒绝成功',
      })
      getList('')
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '审批拒绝失败',
      })
    })
}
const handleReject = (id) => {
  dialogFormVisible.value = true
  approveId.value = id
}
onMounted(() => {
  getList('')
})
</script>

<style lang="scss" scoped>
* {
  box-sizing: border-box;
}
.approve-page {
  margin: 20px;
  padding: 10px;
  background-color: #fff;
  position: relative;
  .content {
    display: flex;
    width: 100%;
    height: 120px;

    img {
      width: 100px;
      height: 100px;
      border-radius: 50%;
    }
    .left {
      width: 100px;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;

      margin-right: 20px;
    }
    .right {
      width: 100%;
      height: 100%;
      background-color: #fff;
    }
  }
}
.card-header {
  position: absolute;
  top: 0;
  left: 0;
  background-color: #c7e8fa;
  color: #4080ff;
  border-radius: 5px;
  padding: 3px 8px;
}
</style>
