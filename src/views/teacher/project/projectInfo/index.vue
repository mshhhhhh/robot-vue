<template>
  <div class="project-info-page">
    <!-- 搜索组件 -->
    <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />
    <div class="add"><el-button type="success" @click="handleAdd"> 新增 </el-button></div>
    <div style="display: flex; flex-wrap: wrap">
      <el-card style="width: 50%" shadow="hover" v-for="(item, index) in dataList" :key="index">
        <div class="content">
          <div class="content-top">
            <div style="width: 70%">
              <el-descriptions :title="item.name" column="2">
                <el-descriptions-item label="项目状态" span="1.5"
                  ><el-tag size="small">{{
                    item.status === 0 ? '已立项' : item.status === 1 ? '进行中' : '已归档'
                  }}</el-tag></el-descriptions-item
                >
                <el-descriptions-item label="项目人数要求">{{ item.num }}人</el-descriptions-item>

                <el-descriptions-item label="立项时间" span="2"
                  >{{ item.createTime || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="启动时间" span="2">
                  {{ item.startTime || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="归档时间" span="2">
                  {{ item.archivedTime || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="项目介绍" :span="2">
                  {{ item.introduction || '-' }}
                </el-descriptions-item>
              </el-descriptions>
            </div>
          </div>
          <div class="echarts">
            <v-chart :option="getGaugeOption(item.process)" style="width: 90%; height: 90%" />
          </div>

          <div class="content-bottom" style="z-index: 9999">
            <el-button type="primary" plain @click="handleClick('detail', item.id, item.status)"
              >详情</el-button
            >
            <el-button
              type="info"
              plain
              @click="handleClick('edit', item.id)"
              :disabled="item.status !== 0"
              >编辑</el-button
            >
            <el-button
              type="danger"
              plain
              @click="handleClick('delete', item.id)"
              :disabled="item.status !== 0"
              >删除</el-button
            >
            <el-button
              type="warning"
              plain
              @click="handleClick('archive', item.id)"
              v-if="item.process === 100"
              >归档</el-button
            >
            <el-button
              type="success"
              plain
              @click="handleClick('start', item.id)"
              :disabled="item.status !== 0"
              >启动</el-button
            >
            <el-button
              type="warning"
              plain
              @click="handleAddPerson(item.id)"
              :disabled="item.status !== 0"
              >邀请成员</el-button
            >
          </div>
        </div>
      </el-card>
    </div>
    <el-pagination
      v-model:current-page="data.pageNum"
      v-model:page-size="data.pageSize"
      class="mt-[20px] m-[10px]"
      background
      layout=" ->,total, prev, pager, next, jumper"
      :total="data.total"
      @current-change="handleCurrentChange"
    />
  </div>
  <PopUp
    :show="isShow"
    :type="type"
    :status="statusp"
    :data="detailList"
    :id="projectId"
    :dataInfo="dataInfo"
    @close="handleClose"
    @update="handleUpdate"
  />
  <el-dialog
    v-model="dialogTableVisible"
    title="邀请项目成员"
    width="1400"
    :before-close="handleClose1"
  >
    <page-content
      ref="contentRef"
      :content-config="contentConfig"
      @operat-click="handleOperatClick"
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
  </el-dialog>
  <el-dialog v-model="dialogFormVisible" title="邀请" width="500" :before-close="handleClose2">
    <el-input v-model="textarea" :rows="2" type="textarea" placeholder="请输入邀请理由" />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handeldInvite"> 确定 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { useUserStore } from '@/store'
import searchConfig from './config/search'
import contentConfig from './config/content' //获取表格配置
import usePage from '@/components/CURD/usePage'
import PopUp from './component/index.vue'
import * as echarts from 'echarts'
import VChart from 'vue-echarts'
import ProjectAPI from '@/api/project'
import ApproveAPI from '@/api/approve'
const userStore = useUserStore()
const id = userStore.userInfo.userId
const { searchRef, contentRef } = usePage()
const data = reactive({
  pageNum: 1,
  pageSize: 10,
  total: 0,
})
// 分页
const handleCurrentChange = (currentPage) => {
  data.pageNum = currentPage
  getList()
}
const getGaugeOption = (value) => {
  return {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: -3,
        min: 0,
        max: 100,
        itemStyle: {
          color: '#58D9F9',
          shadowColor: 'rgba(0,138,255,0.45)',
          shadowBlur: 10,
          shadowOffsetX: 2,
          shadowOffsetY: 2,
        },
        progress: {
          show: true,
          roundCap: true,
          width: 10,
        },
        pointer: {
          icon: 'path://M2090.36389,615.30999 L2090.36389,615.30999 C2091.48372,615.30999 2092.40383,616.194028 2092.44859,617.312956 L2096.90698,728.755929 C2097.05155,732.369577 2094.2393,735.416212 2090.62566,735.56078 C2090.53845,735.564269 2090.45117,735.566014 2090.36389,735.566014 L2090.36389,735.566014 C2086.74736,735.566014 2083.81557,732.63423 2083.81557,729.017692 C2083.81557,728.930412 2083.81732,728.84314 2083.82081,728.755929 L2088.2792,617.312956 C2088.32396,616.194028 2089.24407,615.30999 2090.36389,615.30999 Z', // 省略了
          length: '75%',
          width: 10,
          offsetCenter: [0, '5%'],
        },
        axisLine: {
          roundCap: true,
          lineStyle: {
            width: 10,
          },
        },
        axisLabel: {
          distance: 10,
          color: '#999',
          fontSize: 10,
        },
        detail: {
          fontSize: 15,
          formatter: '项目完成{value}%',
        },
        data: [
          {
            value: value,
          },
        ],
      },
    ],
  }
}
const type = ref('')
const isShow = ref(false)
const dataList = ref([])
const projectId = ref(0)
const statusp = ref('')
const handleClick = (val, val1, val2) => {
  projectId.value = val1
  statusp.value = val2
  console.log('startProject', val1)
  if (val === 'detail') {
    isShow.value = true
    type.value = 'detail'
    getPersonList()
  } else if (val === 'edit') {
    isShow.value = true
    type.value = 'edit'
    getDetail()
  } else if (val === 'delete') {
    type.value = 'delete'
    deleteProject()
  } else if (val === 'archive') {
    type.value = 'archive'
    archiveProject()
  } else if (val === 'start') {
    isShow.value = true
    type.value = 'start'
    getPersonList()
  }
}
const handleClose = () => {
  isShow.value = false
}
const search = ref('')
const status = ref('')
// 搜索
const handleQueryClick = (queryParams) => {
  search.value = queryParams.name
  status.value = queryParams.status
  getList()
}
// 重置
const handleResetClick = () => {
  search.value = ''
  status.value = ''
  getList()
}
// 获取列表数据
const getList = async () => {
  let params = {
    name: search.value,
    pageNum: data.pageNum,
    pageSize: 10,
    teacherId: id,
    status: status.value,
  }
  const res = await ProjectAPI.getPage(params)
  dataList.value = res.list
  data.total = res.total
}

// 获取成员列表
const detailList = ref([])
const getPersonList = async () => {
  const res = await ProjectAPI.getPerson(projectId.value)
  detailList.value = res
}
// 获取详情表单
const dataInfo = ref({})
const getDetail = async () => {
  const res = await ProjectAPI.getDetail(projectId.value)
  dataInfo.value = res
  console.log('获取详情', dataInfo.value)
}
// 编辑回调
const handleUpdate = () => {
  getList()
}
// 新增项目
const handleAdd = () => {
  console.log('新增', isShow.value)
  type.value = 'add'
  isShow.value = true
}

// 启动项目
const startProject = (id) => {
  return new Promise((resolve, reject) => {
    ProjectAPI.startProject(id)
      .then((res) => {
        resolve(res)
      })
      .catch((error) => {
        reject(error)
      })
  })
}

// 归档项目
const archiveProject = async () => {
  await ProjectAPI.archiveProject(projectId.value)
  getList()
}

// 删除项目
const deleteProject = () => {
  ElMessageBox.confirm('确定删除吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await ProjectAPI.deleteProject(projectId.value)

    ElMessage({
      message: '删除成功',
      type: 'success',
    })
    getList()
  })
}
const dialogTableVisible = ref(false)
const data2 = reactive({
  pageNum: 1,
  pageSize: 10,
  total: 0,
})
const handleAddPerson = async (id) => {
  console.log('邀请成员', id)
  projectId.value = id
  dialogTableVisible.value = true
}
const dialogFormVisible = ref(false)
const textarea = ref('')
const studentId = ref(0)
const handeldInvite = async () => {
  const params = {
    projectId: projectId.value,
    type: 4,
    applyReason: textarea.value,
    studentId: studentId.value,
  }
  await ApproveAPI.startForm(params)
  ElMessage({
    message: '邀请成功',
    type: 'success',
  })
  dialogFormVisible.value = false
  dialogTableVisible.value = false
  textarea.value = ''
  studentId.value = 0
}
const handleOperatClick = (val) => {
  setTimeout(() => {
    dialogFormVisible.value = true
  }, 1000)
  console.log('handleOperatClick', val.row)
  studentId.value = val.row.id
}
const handleClose1 = () => {
  dialogTableVisible.value = false
}
const handleClose2 = () => {
  dialogFormVisible.value = false
}
onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.add {
  position: absolute;
  top: 40px;
  right: 30px;
}
.content {
  position: relative;
}
.echarts {
  width: 250px;
  height: 250px;
  position: absolute;
  right: -15px;
  top: 20px;
  z-index: 99;
}

.project-info-page {
  padding: 20px;
  position: relative;
}
.content-top {
  display: flex;
}
:deep(.el-button) {
  z-index: 999 !important;
}
</style>
