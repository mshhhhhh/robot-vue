<template>
  <div style="padding: 20px 20px 0 20px">
    <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />
  </div>

  <div
    class="record-container"
    v-infinite-scroll="load"
    style="overflow: auto"
    v-if="dataList.length"
  >
    <el-timeline>
      <el-timeline-item
        :timestamp="item.date"
        v-for="(item, index) in dataList"
        :key="index"
        placement="top"
        type="primary"
        hollow="true"
      >
        <div style="display: flex; flex-wrap: wrap">
          <el-card shadow="hover" v-for="(item1, index) in item.list" :key="index">
            <el-descriptions direction="vertical" border style="margin-top: 20px">
              <template #extra>
                <el-button
                  type="danger"
                  :disabled="item1.isReturn !== 0"
                  @click="handleReturnClick(item1.id)"
                  >催还</el-button
                >
              </template>
              <el-descriptions-item :rowspan="2" :width="140" label="头像" align="center">
                <el-image style="width: 100px; height: 100px" :src="item1.avatar" />
              </el-descriptions-item>
              <el-descriptions-item label="姓名">{{ item1.name }}</el-descriptions-item>
              <el-descriptions-item label="电话"
                >{{ item1.phone }} <copy-button :text="item1.phone" style="margin-left: 2px"
              /></el-descriptions-item>
              <el-descriptions-item label="负责老师"
                ><el-tag size="small" type="warning">{{
                  item1.teacherName
                }}</el-tag></el-descriptions-item
              >
              <el-descriptions-item label="学号"> {{ item1.username }} </el-descriptions-item>
              <el-descriptions-item label="设备名称">
                {{ item1.resourceName }}
              </el-descriptions-item>
              <el-descriptions-item label="是否为消耗品">
                <el-tag size="small" type="danger">{{
                  item1.isSupplies === 1 ? '是' : '否'
                }}</el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="借用数量">
                <el-tag size="small">{{ item1.borrowNum }}</el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="借用时间"> {{ item1.createTime }} </el-descriptions-item>
              <el-descriptions-item label="借用天数">
                {{ item1.borrowNum }}
              </el-descriptions-item>
              <el-descriptions-item label="实际归还时间">
                {{ item1.actualReturnTime }}
              </el-descriptions-item>
              <el-descriptions-item label="借用状态">
                {{ item1.isReturn === 0 ? '未归还' : item1.isReturn === 1 ? '已归还' : '无需归还' }}
              </el-descriptions-item>
              <el-descriptions-item label="借用原因">
                {{ item1.borrowReason }}
              </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </div>
      </el-timeline-item>
    </el-timeline>
    <el-pagination
      v-bind="pagination"
      :total="page.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
  <el-empty description="无数据" v-else style="height: calc(100vh - 300px)" />
</template>

<script setup>
import usePage from '@/components/CURD/usePage'
import searchConfig from './config/search'
import ResourceAPI from '@/api/equipment'
const { searchRef } = usePage()
const dataList = ref([])
const pagination = {
  background: true,
  layout: '->, prev, pager, next, jumper,total',
  pageSizes: [10, 20, 30, 50],
}
const page = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 10,
})
const handleSizeChange = (size) => {
  page.pageSize = size
}

const handleCurrentChange = (page) => {
  console.log('page', page)
  page.currentPage = page
}
const load = () => {
  console.log('load')
}
function groupByDate(list) {
  const map = {}

  list.forEach((item) => {
    const date = item.createTime.split(' ')[0].split('T')[0] // 提取日期部分
    const newItem = { ...item, createTime: date }

    if (!map[date]) {
      map[date] = []
    }

    map[date].push(newItem)
  })

  return Object.entries(map).map(([date, list]) => ({
    date,
    list,
  }))
}

const getList = async (queryParams) => {
  const { currentPage, pageSize } = page
  const params = {
    page: currentPage,
    size: pageSize,
    ...queryParams,
  }
  const res = await ResourceAPI.getRecordPage(params)

  dataList.value = groupByDate(res.list)
  console.log('dataList', dataList.value)
  page.total = res.total
}
// 搜索
const handleQueryClick = (queryParams) => {
  console.log('queryParams', queryParams)
  getList(queryParams)
}
// 重置
const handleResetClick = (queryParams) => {
  console.log('queryParams', queryParams)
  getList(queryParams)
}
// 催还
const handleReturnClick = async (item) => {
  console.log('item', item)
  await ResourceAPI.remindResource(item).then(() => {
    ElMessage.success('催还成功')
    getList()
  })
}
onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  box-sizing: border-box;
}

.record-container {
  margin: 20px;
  height: calc(100vh - 240px);
  padding: 20px;
  background-color: #fff;
  :deep(.el-card) {
    width: 49%;
    margin-bottom: 10px;
  }
  :deep(.el-card:nth-child(odd)) {
    margin-right: 10px; /* 你可以根据需要调整右边距的值 */
  }
  :deep(.el-timeline-item__timestamp.is-top) {
    font-size: 20px;
    font-weight: bold;
  }
}
</style>
