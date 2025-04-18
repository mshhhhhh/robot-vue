<template>
  <div class="project-info-page">
    <!-- 搜索组件 -->
    <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />
    <div>
      <el-card style="width: 50%" shadow="hover">
        <div class="content">
          <div class="content-top">
            <div style="width: 70%">
              <el-descriptions title="项目名称">
                <el-descriptions-item label="项目状态" span="1.5"
                  ><el-tag size="small">已立项</el-tag></el-descriptions-item
                >
                <el-descriptions-item label="项目人数要求" span="1.5">6人</el-descriptions-item>

                <el-descriptions-item label="立项时间"> 2024-06-01 </el-descriptions-item>
                <el-descriptions-item label="启动时间"> 2024-06-01 </el-descriptions-item>
                <el-descriptions-item label="归档时间"> 2024-06-01 </el-descriptions-item>
              </el-descriptions>
            </div>
          </div>
          <div class="echarts">
            <v-chart :option="myBarPlus" style="width: 100%; height: 100%" />
          </div>

          <div class="content-bottom">
            <el-button type="primary" plain @click="handleClick('detail')">详情</el-button>
            <el-button type="info" plain @click="handleClick('edit')">编辑</el-button>
            <el-button type="danger" plain @click="handleClick('delete')">删除</el-button>
            <el-button type="warning" plain @click="handleClick('archive')">归档</el-button>
            <el-button type="success" plain @click="handleClick('start')">启动</el-button>
          </div>
        </div>
      </el-card>
    </div>
  </div>
  <PopUp :show="isShow" :type="type" @close="isShow = false" />
</template>

<script setup>
import searchConfig from './config/search'
import usePage from '@/components/CURD/usePage'
import PopUp from './component/index.vue'
import * as echarts from 'echarts'
import VChart from 'vue-echarts'
const {
  searchRef,
  // handleQueryClick,
  // handleResetClick,
} = usePage()
let myBarPlus = reactive({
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
        icon: 'path://M2090.36389,615.30999 L2090.36389,615.30999 C2091.48372,615.30999 2092.40383,616.194028 2092.44859,617.312956 L2096.90698,728.755929 C2097.05155,732.369577 2094.2393,735.416212 2090.62566,735.56078 C2090.53845,735.564269 2090.45117,735.566014 2090.36389,735.566014 L2090.36389,735.566014 C2086.74736,735.566014 2083.81557,732.63423 2083.81557,729.017692 C2083.81557,728.930412 2083.81732,728.84314 2083.82081,728.755929 L2088.2792,617.312956 C2088.32396,616.194028 2089.24407,615.30999 2090.36389,615.30999 Z',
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
          value: 10,
        },
      ],
    },
  ],
})
const type = ref('')
const isShow = ref(false)
const handleClick = (val) => {
  isShow.value = true
  if (val === 'detail') {
    type.value = 'detail'
  } else if (val === 'edit') {
    type.value = 'edit'
  } else if (val === 'delete') {
    type.value = 'delete'
  } else if (val === 'archive') {
    type.value = 'archive'
  } else if (val === 'start') {
    type.value = 'start'
  }
}
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.content {
  position: relative;
}
.echarts {
  width: 280px;
  height: 280px;
  position: absolute;
  right: 0;
  top: -18px;
}

.project-info-page {
  padding: 20px;
}
.content-top {
  display: flex;
}
</style>
