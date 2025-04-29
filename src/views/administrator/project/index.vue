<template>
  <div style="padding: 15px 15px 0 15px">
    <el-row>
      <el-col :span="6">
        <el-card style="margin-right: 10px">
          <el-statistic :value="outputValueTeachers">
            <template #title>
              <div style="display: inline-flex; align-items: center">
                教师总数
                <el-icon style="margin-left: 4px" :size="24">
                  <Avatar />
                </el-icon>
              </div>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card style="margin-right: 10px">
          <el-statistic :value="outputValuePersons">
            <template #title>
              <div style="display: inline-flex; align-items: center">
                项目成员总数
                <el-icon style="margin-left: 4px" :size="24">
                  <UserFilled />
                </el-icon>
              </div>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :span="5">
        <el-card style="margin-right: 10px">
          <el-statistic :value="outputValueProjects">
            <template #title>
              <div style="display: inline-flex; align-items: center">
                项目总数
                <el-icon style="margin-left: 4px" :size="24">
                  <Files />
                </el-icon>
              </div>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :span="7">
        <el-card>
          <el-statistic :value="dataStatistics.archivedNums">
            <template #title>
              <div style="display: inline-flex; align-items: center">
                归档项目占总项目比例
                <el-icon style="margin-left: 4px" :size="24">
                  <Flag />
                </el-icon>
              </div>
            </template>
            <template #suffix>/{{ dataStatistics.projectNums }}</template>
          </el-statistic>
        </el-card>
      </el-col>
    </el-row>
  </div>

  <div class="project-info-page">
    <!-- 搜索组件 -->
    <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />

    <div style="display: flex; flex-wrap: wrap">
      <el-card style="width: 50%" shadow="hover" v-for="(item, index) in dataList" :key="index">
        <div class="content">
          <div class="content-top">
            <div style="width: 70%">
              <el-descriptions :title="item.name" :column="2">
                <el-descriptions-item label="项目状态" :span="1.5"
                  ><el-tag size="small">{{
                    item.status === 0 ? '已立项' : item.status === 1 ? '进行中' : '已归档'
                  }}</el-tag></el-descriptions-item
                >
                <el-descriptions-item label="项目人数要求">{{ item.num }}人</el-descriptions-item>

                <el-descriptions-item label="立项时间" :span="2"
                  >{{ item.createTime || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="启动时间" :span="2">
                  {{ item.startTime || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="归档时间" :span="2">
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
            <el-button type="primary" plain @click="handleClick('detail', item.id)">详情</el-button>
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
    :data="detailList"
    :id="projectId"
    :dataInfo="dataInfo"
    @close="handleClose"
  />
</template>

<script setup lang="ts">
import searchConfig from './config/search'
import usePage from '@/components/CURD/usePage'
import PopUp from './component/index.vue'
import * as echarts from 'echarts'
import VChart from 'vue-echarts'
import { GaugeChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  AxisPointerComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { use } from 'echarts/core'
use([
  CanvasRenderer,
  GaugeChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  AxisPointerComponent,
])
import ProjectAPI from '@/api/project'
const { searchRef } = usePage()
import { useTransition } from '@vueuse/core'
import { status } from 'nprogress'
// 定义响应式数据
const dataStatistics = reactive({
  persons: 0,
  teachers: 0,
  archivedNums: 0,
  projectNums: 0,
})
// 定义每个数字动画效果
const teachersSource = ref(0)
const personsSource = ref(0)
const projectsSource = ref(0)

const outputValueTeachers = useTransition(teachersSource, { duration: 2000 })
const outputValuePersons = useTransition(personsSource, { duration: 2000 })
const outputValueProjects = useTransition(projectsSource, { duration: 2000 })

// 获取数据
const getStatistics = async () => {
  const res = await ProjectAPI.getProjectStatistics()
  Object.assign(dataStatistics, res)

  // 更新动画源
  teachersSource.value = dataStatistics.teachers
  personsSource.value = dataStatistics.persons
  projectsSource.value = dataStatistics.projectNums
}

// 页面加载就调用
getStatistics()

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
const handleClick = (val, val1) => {
  projectId.value = val1
  if (val === 'detail') {
    isShow.value = true
    type.value = 'detail'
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
    teacherId: '',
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
}

onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
:deep(.el-statistic__head) {
  color: #a8446c;
  font-size: 22px;
  font-weight: 500;
  margin-bottom: 10px;
}
:deep(.el-statistic__content) {
  font-size: 20px;
  color: #484b3e;
}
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
