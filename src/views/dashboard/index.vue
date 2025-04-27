<template>
  <div class="dashboard-container">
    <el-card shadow="never" class="mt-2">
      <el-row>
        <el-col :span="16" :xs="24">
          <div class="flex-x-start">
            <img
              class="wh-80px rounded-full"
              :src="userStore.userInfo.avatar + '?imageView2/1/w/80/h/80'"
            />
            <div class="ml-5">
              <!-- <p>{{ greetings }}</p> -->
              <p>Hello, student</p>
              <p class="text-sm text-gray">今日天气晴朗，气温在15℃至25℃之间，东南风。</p>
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
                    我的任务总数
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
                    我的项目总数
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
          <v-chart :option="myBarPlus" style="width: 100%; height: 100%" />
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
                <el-link @click="handleOpenNoticeDetail(item.id)">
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

    <!-- <NoticeDetail ref="noticeDetailRef" /> -->
  </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

// 引入你用到的图表和组件
import { PieChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components'

use([CanvasRenderer, PieChart, TitleComponent, TooltipComponent, LegendComponent])

import router from '@/router'

import LogAPI, { type VisitStatsVO } from '@/api/log'
import NoticeAPI, { type NoticePageVO } from '@/api/notice'

import { useUserStore } from '@/store/modules/user'
import { formatGrowthRate } from '@/utils'

import TAPI from '@/api/index'

const teachersSource = ref(0)
const personsSource = ref(0)
const outputValueTeachers = useTransition(teachersSource, { duration: 2000 })
const outputValuePersons = useTransition(personsSource, { duration: 2000 })

// 获取数据
const getStatistics = async () => {
  const res = await TAPI.getPage()
  // 更新动画源
  // teachersSource.value = res
  console.log('sdiufvo', res)
}
getStatistics()
const getStatistics1 = async () => {
  const res = await TAPI.getPage1()
  // 更新动画源
  // personsSource.value = res
}
getStatistics1()

let myBarPlus = reactive({
  title: {
    text: '任务完成比',
    left: 'center',
  },
  tooltip: {
    trigger: 'item',
  },
  legend: {
    orient: 'vertical',
    left: 'left',
  },
  series: [
    {
      name: 'Access From',
      type: 'pie',
      radius: '50%',
      data: [
        { value: 1048, name: '完成' },
        { value: 735, name: '未完成' },
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    },
  ],
})

defineOptions({
  name: 'Dashboard',
  inheritAttrs: false,
})

const noticeDetailRef = ref()

const notices = ref<NoticePageVO[]>([])

const userStore = useUserStore()
const date: Date = new Date()
const greetings = computed(() => {
  const hours = date.getHours()
  if (hours >= 6 && hours < 8) {
    return '晨起披衣出草堂，轩窗已自喜微凉🌅！'
  } else if (hours >= 8 && hours < 12) {
    return '上午好，' + userStore.userInfo.nickname + '！'
  } else if (hours >= 12 && hours < 18) {
    return '下午好，' + userStore.userInfo.nickname + '！'
  } else if (hours >= 18 && hours < 24) {
    return '晚上好，' + userStore.userInfo.nickname + '！'
  } else {
    return '偷偷向银河要了一把碎星，只等你闭上眼睛撒入你的梦中，晚安🌛！'
  }
})

// const visitStatsLoading = ref(true)
// const visitStatsData = ref<VisitStatsVO>({
//   todayUvCount: 0,
//   uvGrowthRate: 0,
//   totalUvCount: 0,
//   todayPvCount: 0,
//   pvGrowthRate: 0,
//   totalPvCount: 0,
// })

// 加载访问统计数据
// const loadVisitStatsData = async () => {
//   LogAPI.getVisitStats()
//     .then((data) => {
//       visitStatsData.value = data
//     })
//     .finally(() => {
//       visitStatsLoading.value = false
//     })
// }

// 根据增长率获取样式
// const getGrowthRateClass = (growthRate?: number): string => {
//   if (!growthRate) {
//     return 'color-[--el-color-info]'
//   }

//   if (growthRate > 0) {
//     return 'color-[--el-color-danger]'
//   } else if (growthRate < 0) {
//     return 'color-[--el-color-success]'
//   } else {
//     return 'color-[--el-color-info]'
//   }
// }

const loadMyNotice = () => {
  NoticeAPI.getMyNoticePage({ pageNum: 1, pageSize: 10 }).then((data) => {
    notices.value = data.list
  })
}

// 查看更多
function handleViewMoreNotice() {
  router.push({ path: '/myNotice' })
}

// 打开通知公告
function handleOpenNoticeDetail(id: string) {
  noticeDetailRef.value.openNotice(id)
}

onMounted(() => {
  // loadVisitStatsData()
  loadMyNotice()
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
  background-color: #fff;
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
