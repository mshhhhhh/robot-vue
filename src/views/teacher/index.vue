<template>
  <div class="dashboard-container">
    <el-card shadow="never" class="mt-2">
      <el-row>
        <el-col :span="16" :xs="24">
          <div class="flex-x-start">
            <img
              style="width: 80px; height: 80px"
              class="wh-80px rounded-full"
              :src="userStore.userInfo.avatar + '?imageView2/1/w/80/h/80'"
            />
            <div class="ml-5">
              <p>{{ greetings }}</p>
              <p class="text-sm text-gray">{{ weatherInfo }}</p>
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <div style="display: flex; width: 100%">
      <div style="width: 50%">
        <el-row :gutter="10" class="mt-5">
          <el-col :span="12">
            <el-card style="margin-right: 10px">
              <el-statistic :value="outputValueTeachers">
                <template #title>
                  <div style="display: inline-flex; align-items: center">
                    我的项目总数
                    <el-icon style="margin-left: 4px" :size="24">
                      <Avatar />
                    </el-icon>
                  </div>
                </template>
              </el-statistic> </el-card
          ></el-col>
          <el-col :span="12">
            <el-card style="margin-right: 10px">
              <el-statistic :value="outputValuePersons">
                <template #title>
                  <div style="display: inline-flex; align-items: center">
                    我的成员总数
                    <el-icon style="margin-left: 4px" :size="24">
                      <UserFilled />
                    </el-icon>
                  </div>
                </template>
              </el-statistic>
            </el-card>
          </el-col>
        </el-row>
        <div class="echarts">
          <v-chart :option="myLinePlus" style="width: 100%; height: 100%" />
        </div>
      </div>

      <div style="width: 50%; margin-top: 20px">
        <!-- 通知公告 -->
        <el-col :xs="24" :span="24">
          <el-card>
            <template #header>
              <div class="flex-x-between">
                <div class="flex-y-center">通知公告</div>
                <el-link type="primary">
                  <span class="text-xs" @click="handleViewMoreNotice">查看更多</span>
                  <el-icon class="text-xs">
                    <ArrowRight />
                  </el-icon>
                </el-link>
              </div>
            </template>

            <el-scrollbar height="400px">
              <div v-for="(item, index) in notices" :key="index" class="flex-y-center py-4">
                <DictLabel v-model="item.type" code="notice_type" size="small" />
                <el-text truncated class="!mx-2 flex-1 !text-xs !text-gray">
                  {{ item.title }}
                </el-text>
                <el-link @click="handleOpenNoticeDetail(item)">
                  <el-icon class="text-sm">
                    <View />
                  </el-icon>
                </el-link>
              </div>
            </el-scrollbar>
          </el-card>
        </el-col>
      </div>
    </div>
    <!-- 通知公告弹窗 -->
    <NoticeDetail ref="noticeDetailRef" />
  </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import VChart from 'vue-echarts'
import { LineChart, PieChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  AxisPointerComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { use } from 'echarts/core'

// Register ECharts components
use([
  CanvasRenderer,
  LineChart,
  PieChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  AxisPointerComponent,
])
import TAPI from '@/api/index'
import router from '@/router'
import { useUserStore } from '@/store/modules/user'
import NoticeAPI, { type NoticePageVO } from '@/api/notice'
import LogAPI, { type VisitStatsVO } from '@/api/log'
import { formatGrowthRate } from '@/utils'
/**
 * 统计卡片
 */
const source = ref(0)
const source1 = ref(0)
const outputValueTeachers = useTransition(source, { duration: 2000 })
const outputValuePersons = useTransition(source1, { duration: 2000 })
// 获取数据
const getStatistics = async () => {
  const res = await TAPI.getPage2()
  // 更新动画源
  source.value = res
}
getStatistics()
const getStatistics1 = async () => {
  const res = await TAPI.getPage3()
  // 更新动画源
  source1.value = res
}
getStatistics1()
/**
 * 统计图配置项
 */
let myLinePlus = reactive({
  title: {
    text: '每日新增成员数', // <<=== 这里是总标题
    left: 'center', // 标题居中
    top: 'top', // 标题在上面
    textStyle: {
      fontSize: 18,
      fontWeight: 'bold',
    },
  },
  xAxis: {
    type: 'category',
    data: [],
  },
  yAxis: {
    name: '人',
    type: 'value',
  },
  series: [
    {
      data: [],
      type: 'line',
      smooth: true,
    },
  ],
})
const lineData = async () => {
  const res = await TAPI.getPie2()
  console.log('sfdoi', res)
  const dates = res.map((item) => item.date)
  const counts = res.map((item) => item.count)
  myLinePlus.series[0].data = counts
  myLinePlus.xAxis.data = dates
}
lineData()
// defineOptions({
//   name: 'Dashboard',
//   inheritAttrs: false,
// })

const userStore = useUserStore()
const date: Date = new Date()
const greetings = computed(() => {
  const hours = date.getHours()
  if (hours >= 6 && hours < 8) {
    return '晨起披衣出草堂，轩窗已自喜微凉🌅！'
  } else if (hours >= 8 && hours < 12) {
    return '上午好，' + userStore.userInfo.nname + '！'
  } else if (hours >= 12 && hours < 18) {
    return '下午好，' + userStore.userInfo.name + '！'
  } else if (hours >= 18 && hours < 24) {
    return '晚上好，' + userStore.userInfo.name + '！'
  } else {
    return '偷偷向银河要了一把碎星，只等你闭上眼睛撒入你的梦中，晚安🌛！'
  }
})

const noticeDetailRef = ref()
const notices = ref<NoticePageVO[]>([])
const loadMyNotice = () => {
  NoticeAPI.getMyNoticePage({ pageNum: 1, pageSize: 10, isRead: 0 }).then((data) => {
    notices.value = data.list
  })
}
// 查看更多
function handleViewMoreNotice() {
  router.push({ path: '/info/notice' }).then(() => {
    location.reload()
  })
}
// 打开通知公告
function handleOpenNoticeDetail(item) {
  noticeDetailRef.value.openNotice(item)
}
import axios from 'axios'

const weatherInfo = ref('加载中...')
onMounted(async () => {
  // loadVisitStatsData()
  loadMyNotice()
  try {
    // 这里用一个免费天气 API 示例
    const response = await axios.get('https://api.example.com/weather/today')
    const data = response.data
    // 假设接口返回 { weather: '晴朗', low: 15, high: 25, wind: '东南风' }
    weatherInfo.value = `今日天气${data.weather}，气温在${data.low}℃至${data.high}℃之间，${data.wind}。`
  } catch (error) {
    weatherInfo.value = '天气信息加载失败'
    console.error(error)
  }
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
.echarts {
  // background-color: #fff;
  width: 98%;
  height: 380px;
  margin-top: 20px;
  // position: absolute;
  // right: -15px;
  // top: 20px;
  // z-index: 99;
}
.dashboard-container {
  position: relative;
  padding: 24px;

  .github-corner {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 1;
    border: 0;
  }
}
</style>
