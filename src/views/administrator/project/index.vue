<template>
  <div style="padding: 15px 15px 0 15px">
    <el-row>
      <el-col :span="6">
        <el-card style="margin-right: 10px">
          <el-statistic :value="outputValue">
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
          <el-statistic :value="outputValue">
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
      <el-col :span="6">
        <el-card style="margin-right: 10px">
          <el-statistic :value="outputValue">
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
      <el-col :span="6">
        <el-card>
          <el-statistic :value="138">
            <template #title>
              <div style="display: inline-flex; align-items: center">
                归档项目占总项目比例
                <el-icon style="margin-left: 4px" :size="24">
                  <Flag />
                </el-icon>
              </div>
            </template>
            <template #suffix>/100</template>
          </el-statistic>
        </el-card>
      </el-col>
    </el-row>
  </div>

  <div class="app-container">
    <div class="search-bar">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="关键字" prop="keywords">
          <el-input
            v-model="queryParams"
            placeholder="请输入教师名称"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="search" @click="handleQuery">搜索</el-button>
          <el-button icon="refresh" @click="handleResetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-card shadow="never">
      <el-scrollbar height="calc(100vh - 360px)">
    <el-table v-loading="loading" :data="tableData">
        <el-table-column>
          <template #default="props">
            <div style="font-size: 20px; font-weight: bold; margin: 5px 0">
              教师名称：{{ props.row.name }}
            </div>
            <el-table :data="props.row.children">
              <el-table-column type="expand">
                <template #default="props">
                  <div m="4">
                    <p m="t-0 b-2">项目人数: {{ props.row.numberPersons }}</p>
                    <p m="t-0 b-2">项目状态: {{ props.row.status }}</p>
                    <p m="t-0 b-2">归档时间: {{ props.row.endDate || '--' }}</p>

                    <h3>Family</h3>
                    <el-table :data="props.row.family">
                      <el-table-column label="用户名" prop="zip" />
                      <el-table-column label="成员姓名" prop="name" />
                      <el-table-column label="手机号" prop="state" />
                      <el-table-column label="邮箱" prop="city" />
                      <el-table-column label="成员任务" prop="address" />
                    </el-table>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="立项时间" prop="date" />
              <el-table-column label="项目名称" prop="name" />
            </el-table>
          </template>
        </el-table-column>
      </el-table>
  </el-scrollbar>

    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useTransition } from '@vueuse/core'
const source = ref(0)
const outputValue = useTransition(source, {
  duration: 2000,
})
source.value = 172000
defineOptions({
  name: 'SysMenu',
  inheritAttrs: false,
})

// import MenuAPI, { MenuQuery, MenuForm, MenuVO } from '@/api/system/menu'
import { MenuTypeEnum } from '@/enums/MenuTypeEnum'

const tableData = [
  {
    id: 1,
    name: '李四',
    children: [
      {
        id: 11,
        date: '2016-05-01', //立项时间
        name: '北大法宝v的', //项目名称
        numberPersons: 2, //项目人数
        status: '待审批', //项目状态
        endDate: '2016-05-03', //项目归档时间
        family: [
          {
            name: 'Jerry',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
          {
            name: 'Spike',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
          {
            name: 'Tyke',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
        ],
      },
      {
        id: 12,
        date: '2016-05-02',
        name: '不付款方便的看来你不V领的烦恼',
      },
    ],
  },
  {
    id: 2,
    name: '张珊',
  },
  {
    id: 3,
    name: '王五',
    children: [
      {
        id: 31,
        date: '2016-05-01', //立项时间
        name: '北大法宝v的', //项目名称
        numberPersons: 2, //项目人数
        status: '待审批', //项目状态
        endDate: '2016-05-03', //项目归档时间
      },
      {
        id: 32,
        date: '2016-05-02',
        name: '不付款方便的看来你不V领的烦恼',
      },
    ],
  },
  {
    id: 1,
    name: '李四',
    children: [
      {
        id: 11,
        date: '2016-05-01', //立项时间
        name: '北大法宝v的', //项目名称
        numberPersons: 2, //项目人数
        status: '待审批', //项目状态
        endDate: '2016-05-03', //项目归档时间
        family: [
          {
            name: 'Jerry',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
          {
            name: 'Spike',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
          {
            name: 'Tyke',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
        ],
      },
      {
        id: 12,
        date: '2016-05-02',
        name: '不付款方便的看来你不V领的烦恼',
      },
    ],
  },
  {
    id: 1,
    name: '李四',
    children: [
      {
        id: 11,
        date: '2016-05-01', //立项时间
        name: '北大法宝v的', //项目名称
        numberPersons: 2, //项目人数
        status: '待审批', //项目状态
        endDate: '2016-05-03', //项目归档时间
        family: [
          {
            name: 'Jerry',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
          {
            name: 'Spike',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
          {
            name: 'Tyke',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
        ],
      },
      {
        id: 12,
        date: '2016-05-02',
        name: '不付款方便的看来你不V领的烦恼',
      },
    ],
  },
  {
    id: 1,
    name: '李四',
    children: [
      {
        id: 11,
        date: '2016-05-01', //立项时间
        name: '北大法宝v的', //项目名称
        numberPersons: 2, //项目人数
        status: '待审批', //项目状态
        endDate: '2016-05-03', //项目归档时间
        family: [
          {
            name: 'Jerry',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
          {
            name: 'Spike',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
          {
            name: 'Tyke',
            state: 'California',
            city: 'San Francisco',
            address: '3650 21st St, San Francisco',
            zip: 'CA 94114',
          },
        ],
      },
      {
        id: 12,
        date: '2016-05-02',
        name: '不付款方便的看来你不V领的烦恼',
      },
    ],
  },
]

const queryFormRef = ref(ElForm)
const loading = ref(false)

// 查询参数
const queryParams = ref()
// 菜单表格数据
const menuTableData = ref([])
// 查询菜单
function handleQuery() {
  console.log('查询参数', queryParams)

  // loading.value = true
  // MenuAPI.getList(queryParams)
  //   .then((data) => {
  //     menuTableData.value = data
  //     console.log('菜单数据', menuTableData.value)
  //   })
  //   .finally(() => {
  //     loading.value = false
  //   })
}

// 重置查询
function handleResetQuery() {
  queryFormRef.value.resetFields()
  handleQuery()
}
onMounted(() => {
  handleQuery()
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
</style>
