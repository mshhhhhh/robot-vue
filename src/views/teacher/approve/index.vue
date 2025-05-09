<template>
  <div class="approve-page">
    <div class="container">
      <div class="content">
        <Card class="item" :spanList="cardList" @handleClick="handleClick" />
      </div>
    </div>
  </div>
  <el-dialog v-model="dialogVisible" fullscreen top="40vh" width="70%" draggable   :before-close="handleClose">
    <!-- 搜索组件 -->
    <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />
    <div class="approve-page1">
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
          <!-- {{item.status}} -->

            <div class="content">
            <div class="card-header">{{formatStatus(item.status)}}</div>
              <el-popover placement="right" :width="400">
                <template #reference>
                  <div class="left">
                    <img :src="item.avatar" alt="" />
                  </div>
                </template>
                <el-descriptions :column="2">
                  <el-descriptions-item label="姓名">{{ item.name }}</el-descriptions-item>
                  <el-descriptions-item label="手机号">{{ item.mobile }}</el-descriptions-item>
                  <el-descriptions-item label="负责教师" v-if="Title==='设备借用审批'">{{
                    item.teacherName
                  }}</el-descriptions-item>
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
                  <el-descriptions-item label="申请时间">{{
                    item.createTime
                  }}</el-descriptions-item>
                  <el-descriptions-item label="借用天数"  v-if="Title==='设备借用审批'">{{ item.days }}</el-descriptions-item>
                  <el-descriptions-item label="借用设备名称"  v-if="Title==='设备借用审批'">{{
                    item.resourceName
                  }}</el-descriptions-item  v-if="Title==='设备借用审批'">
                  <el-descriptions-item label="借用设备总数"  v-if="Title==='设备借用审批'">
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
    <el-dialog v-model="dialogFormVisible" title="拒绝" width="500"   :before-close="handleClose1">
      <el-input v-model="data.textarea" :rows="2" type="textarea" placeholder="请输入拒绝理由" />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button type="primary" @click="handelDelect"> 确定 </el-button>
        </div>
      </template>
    </el-dialog>

    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="dialogVisible = false"> 关闭 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import usePage from '@/components/CURD/usePage'
import searchConfig from './config/search'
import ApproveAPI from '@/api/approve'
const { searchRef} = usePage()
import { ref } from 'vue'
import card1 from '@/assets/images/login-bg.jpg'
import Card from './components/index.vue'
const cardList = [
  {
    url: card1,
    title: '人员流动审批',
  },
  {
    url: card1,
    title: '设备借用审批',
  },
  {
    url: card1,
    title: '项目成员审批',
  },
]
const dialogVisible = ref(false)
const flagType = ref('0')
const Title = ref('')
const handleClose = () => {
  dialogVisible.value = false
}
const handleClose1 = () => {
  dialogFormVisible.value = false
}
const handleClick = (title: string) => {
  console.log(title)
  Title.value = title
  if (title === '人员流动审批') {
    flagType.value = '1'
  } else if (title === '项目成员审批') {
    flagType.value = '3'
  } else if (title === '设备借用审批') {
    flagType.value = '2'
  }
  dialogVisible.value = true
  getList('')
}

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
  0: '待审批',
  1: '已通过',
  2: '已拒绝',
}
// 分页
const handleCurrentChange = (currentPage: number) => {
  data.pageNum = currentPage
  getList('')
}
const formatStatus = (status: string | number) => {
  return statusMap[status] || '未知状态'
}
const handleQueryClick = (queryParams) => {
  getList(queryParams)
}
const handleResetClick = (queryParams) => {
  getList('')
}
watch(activeName, (val) => {
  console.log('切换后 activeName 变成：', val)
  getList('')
})
const getList = async (val) => {
  let params = {
    status: activeName.value,
    flag: flagType.value,
    pageNum: data.pageNum,
    pageSize: data.pageSize,
    ...val,
  }
  const res = await ApproveAPI.getPage(params)
  data.dataList = res.list
  console.log('列表数据', res.list)

  data.total = res.total
}

const handleApprove = (id) => {
  ElMessageBox.confirm('确定同意该申请？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    const res = await ApproveAPI.approveForm(id)
    console.log('审批通过', res)

    ElMessage({
      type: 'success',
      message: '审批通过成功',
    })
    getList('')
  })
}
const handelDelect = async () => {
  const res = await ApproveAPI.refuseForm(approveId.value, data.textarea)
  ElMessage({
    type: 'success',
    message: '审批拒绝成功',
  })
  dialogFormVisible.value = false
  data.textarea=''
  getList('')
}
const handleReject = (id) => {
  dialogFormVisible.value = true
  approveId.value = id
}
</script>

<style scoped lang="scss">
.approve-page {
  padding: 20px;
  display: flex;
  justify-content: center;
  width: 100%;
  height: calc(100vh - 50px);

  background: repeating-linear-gradient(
      -1deg,
      rgba(0, 0, 0, 0.1) 0,
      rgba(0, 0, 0, 0.1) 1px,
      rgba(255, 255, 255, 0.1) 1px,
      rgba(255, 255, 255, 0.1) 2px,
      transparent 2px,
      transparent 10px
    ),
    repeating-linear-gradient(
      1deg,
      transparent 0,
      transparent 7px,
      rgba(255, 255, 255, 0.1) 7px,
      rgba(255, 255, 255, 0.1) 8px
    ),
    repeating-linear-gradient(
      0deg,
      transparent 0,
      transparent 12px,
      rgba(255, 255, 255, 0.2) 12px,
      rgba(255, 255, 255, 0.1) 13px
    ),
    repeating-linear-gradient(
      0deg,
      transparent 0,
      transparent 17px,
      rgba(0, 0, 0, 0.4) 17px,
      rgba(0, 0, 0, 0.4) 18px
    ),
    linear-gradient(
      135deg,
      hsla(200, 25%, 15%, 0.5) 0,
      hsla(200, 45%, 20%, 0.5) 0%,
      hsla(215, 30%, 45%, 0.5) 30%,
      hsla(215, 30%, 35%, 0.5) 50%,
      hsla(205, 25%, 45%, 0.5) 70%,
      hsla(200, 35%, 30%, 0.5) 100%
    ),
    linear-gradient(
      180deg,
      hsl(220, 5%, 35%) 0,
      hsl(230, 15%, 25%) 35%,
      hsl(245, 15%, 20%) 65%,
      hsl(220, 20%, 10%) 100%
    );
}
.container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  .content {
    width: 100%;
    max-width: 1300px;
    min-width: 900px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
.approve-page1 {
  margin: 20px;
  padding: 10px;
  background-color: #fff;

  .content {
    display: flex;
    width: 100%;
    height: 120px;
    position: relative;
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
  .card-header {
  position: absolute;
  top: -20px;
  left: -20px;
  background-color: #c7e8fa;
  color: #4080ff;
  border-radius: 5px;
  padding: 3px 8px;
}
}

</style>
