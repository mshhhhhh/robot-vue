<template>
  <div class="app-container">
    <div class="search-bar">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="关键字" prop="keywords">
          <el-input
            v-model="queryParams.keywords"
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
      <el-table
        v-loading="loading"
        :data="tableData"
      >
        <el-table-column label="教师姓名" prop="name" min-width="200" >
          <template #default="props">
         <div style="font-size: 20px;font-weight: bold;">{{ props.row.name }}</div>
            <el-table :data="props.row.children" >
              <el-table-column type="expand">
                <template #default="props">
                  <div m="4">
                    <p m="t-0 b-2">项目人数: {{ props.row.numberPersons }}</p>
                    <p m="t-0 b-2">项目状态: {{ props.row.status }}</p>
                    <p m="t-0 b-2">归档时间: {{ props.row.endDate||"--" }}</p>

                    <h3>Family</h3>
                    <el-table :data="props.row.family" >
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
    </el-card>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  name: 'SysMenu',
  inheritAttrs: false,
})

// import MenuAPI, { MenuQuery, MenuForm, MenuVO } from '@/api/system/menu'
import { MenuTypeEnum } from '@/enums/MenuTypeEnum'

const tableData: User[] = [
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
]

const queryFormRef = ref(ElForm)
const loading = ref(false)


// 查询参数
const queryParams = reactive<MenuQuery>({})
// 菜单表格数据
const menuTableData = ref<MenuVO[]>([])
// 查询菜单
function handleQuery() {
  console.log('查询参数', queryParams);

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
