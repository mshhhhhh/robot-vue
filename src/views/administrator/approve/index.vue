<template>
  <!-- 搜索组件 -->
  <page-search
    ref="searchRef"
    :search-config="searchConfig"
    @query-click="handleQueryClick"
    @reset-click="handleResetClick"
  />
  <div class="approve-page">
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane
        :label="item.label"
        :name="item.value"
        v-for="(item, index) in tabsList"
        :key="index"
      >
        <el-card shadow="always">
          <div class="card-header">待审批</div>
          <div class="content">
            <el-popover placement="right" :width="400">
              <template #reference>
                <div class="left">
                  <img
                    src="https://foruda.gitee.com/images/1723603502796844527/03cdca2a_716974.gif"
                    alt=""
                  />
                </div>
              </template>
              <el-descriptions :column="2">
                <el-descriptions-item label="姓名">kooriookami</el-descriptions-item>
                <el-descriptions-item label="手机号">18100000000</el-descriptions-item>
                <el-descriptions-item label="负责教师">Suzhou</el-descriptions-item>
                <el-descriptions-item label="学号">
                  <el-tag size="small">School</el-tag>
                </el-descriptions-item>
              </el-descriptions>
            </el-popover>
            <div class="right">
              <el-descriptions title="待审批单号" :column="4">
                <template #extra>
                  <el-button type="success" plain>同意</el-button>
                  <el-button type="danger" plain>拒绝</el-button>
                </template>
                <el-descriptions-item label="借用时间">kooriookami</el-descriptions-item>
                <el-descriptions-item label="预计归还时间">18100000000</el-descriptions-item>
                <el-descriptions-item label="借用设备名称">Suzhou</el-descriptions-item>
                <el-descriptions-item label="借用设备总数">
                  <el-tag size="small">School</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="申请说明">
                  No.1188, Wuzhong Avenue, Wuzhong District, Suzhou, Jiangsu Province
                </el-descriptions-item>
              </el-descriptions>
            </div>
          </div>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import type { TabsPaneContext } from 'element-plus'
import usePage from '@/components/CURD/usePage'
import searchConfig from './config/search'
import ApproveAPI from '@/api/approve'
const { searchRef, handleResetClick } = usePage()
const activeName = ref(0)
const data = reactive({
  pageNum: 1,
  pageSize: 10,
  dataList: [],
})
const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event)
}
const tabsList = [
  { value: 0, label: '全部' },
  { value: 1, label: '待审批' },
  { value: 2, label: '已通过' },
  { value: 3, label: '已拒绝' },
]
const handleQueryClick = (queryParams) => {
  console.log('审批', queryParams)
  getList(queryParams)
}
const getList = async (val) => {
  let params = {
    flag: 0,
    pageNum: data.pageNum,
    pageSize: data.pageSize,
    ...val,
  }
  const res = await ApproveAPI.getPage(params)
  console.log('dfvufd', res)
}
getList('')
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
