<template>
  <div>
    <!-- 搜索组件 -->
    <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />
    <!-- 表格组件 -->
    <page-content
      ref="contentRef"
      :content-config="contentConfig"
      @export-click="handleExportClick"
      @search-click="handleSearchClick"
      @filter-change="handleFilterChange"
      @toolbar-click="handleToolbar"
    >
      <!-- 状态插槽 -->
      <!-- <template #status="scope">
        <el-tag :type="scope.row[scope.prop] == 1 ? 'success' : 'info'">
          {{ scope.row[scope.prop] == 1 ? '启用' : '禁用' }}
        </el-tag>
      </template> -->
    </page-content>
    <!-- 编辑 -->
    <page-modal
      ref="editModalRef"
      :modal-config="editModalConfig"
      @submit-click="handleSubmitClick"
    >
      <template #gender="scope">
        <Dict v-model="scope.formData[scope.prop]" code="gender" v-bind="scope.attrs" />
      </template>
    </page-modal>
  </div>
  <el-dialog v-model="dialogTableVisible" :before-close="handleClose">
    <el-steps :space="600" :active="active" finish-status="success" align-center>
      <el-step title="选择项目" />
      <el-step title="选择项目节点" />
      <el-step title="选择项目成员" />
      <el-step title="填写任务表单" />
    </el-steps>
    <div
      v-if="active === 1"
      style="width: 300px; display: flex; justify-content: center; margin: 30px 200px"
    >
      <el-table :data="gridData" v-if="active === 1">
        <el-table-column property="name" label="项目名称" width="150" />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button
              link
              type="primary"
              size="small"
              @click.prevent="xuanze(scope.row)"
              :disabled="isXz"
            >
              选择
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div v-if="active === 2">
      <el-table :data="projectNodes" style="width: 100%">
        <el-table-column prop="id" label="节点id" />
        <el-table-column prop="sort" label="节点序号（按步骤排列）" />
        <el-table-column prop="name" label="节点名称" />
        <el-table-column prop="description" label="节点描述" />
        <el-table-column label="操作">
          <template #default="scope">
            <el-button
              link
              type="primary"
              size="small"
              @click.prevent="xuanze(scope.row)"
              :disabled="isXz"
            >
              选择
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div v-if="active === 3">
      <el-table :data="personData">
        <!-- <el-table-column property="username" label="学号" /> -->
        <el-table-column property="name" label="姓名" />
        <el-table-column property="email" label="邮箱" />
        <el-table-column property="mobile" label="手机号" />
        <el-table-column property="gender" label="性别">
          <template #default="scope">
            <span>
              {{ scope.row.gender ? '男' : '女' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column property="isCaptain" label="是否为队长">
          <template #default="scope">
            <span>
              {{ scope.row.isCaptain ? '是' : '否' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-button
              link
              type="primary"
              size="small"
              @click.prevent="xuanze(scope.row)"
              :disabled="isXz"
            >
              选择
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div v-if="active === 4" style="width: 600px; margin-top: 30px">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <!-- 任务名称 -->
        <el-form-item label="任务名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入任务名称"></el-input>
        </el-form-item>

        <!-- 任务描述 -->
        <el-form-item label="任务描述" prop="description">
          <el-input v-model="formData.description" placeholder="请输入任务描述"></el-input>
        </el-form-item>

        <!-- 预计开始时间 -->
        <el-form-item label="开始时间" prop="expectedStartTime">
          <el-date-picker
            v-model="formData.expectedStartTime"
            type="datetime"
            placeholder="请选择预计开始时间"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
          ></el-date-picker>
        </el-form-item>

        <!-- 预计结束时间 -->
        <el-form-item label="结束时间" prop="endTime">
          <el-date-picker
            v-model="formData.endTime"
            type="datetime"
            placeholder="请选择预计结束时间"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
          ></el-date-picker>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="handlePrev" :disabled="active === 1">上一步 </el-button>
        <el-button type="primary" @click="handleNext" :disabled="!isXz && !formData.name"
          >下一步
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import TaskAPI from '@/api/task'
import usePage from '@/components/CURD/usePage'
import type { IObject, IOperatData } from '@/components/CURD/types'
import contentConfig from './config/content' //获取表格配置
import searchConfig from './config/search'
import editModalConfig from './config/edit'
const {
  searchRef,
  contentRef,
  editModalRef,
  handleQueryClick,
  handleResetClick,
  handleExportClick,
  handleSearchClick,
  handleSubmitClick,
  handleFilterChange,
} = usePage()
const handleClose = () => {
  dialogTableVisible.value = false
}
// 其他操作列
const dialogTableVisible = ref(false)
const active = ref(1)
//项目表格
const gridData = ref([])
const getList = async () => {
  await TaskAPI.getProjectList({ flag: 1 }).then((res) => {
    console.log('项目列表', res)
    gridData.value = res
  })
}

const projectNodes = ref([])
// 选择项目节点
const getProjectList = async () => {
  await TaskAPI.getProjectNodeList(projectID.value).then((res) => {
    console.log('项目节点列表', res)
    projectNodes.value = res
  })
}
const personData = ref([])
const getPersonList = async () => {
  await TaskAPI.getProjectMemberList(projectID.value).then((res) => {
    console.log('项目成员列表', res)
    personData.value = res
  })
}

const projectID = ref(0)
const projectNodeId = ref(0)
const personId = ref(0)
const isXz = ref(false)
const xuanze = (row) => {
  console.log(row, active.value)
  isXz.value = true
  if (active.value === 1) {
    projectID.value = row.id
  } else if (active.value === 2) {
    projectNodeId.value = row.id
  } else if (active.value === 3) {
    personId.value = row.id
  }
}

const handleToolbar = (name: string) => {
  // 打开弹窗
  dialogTableVisible.value = true
  getList()
}
// 表单
const formData = ref({
  name: '',
  description: '',
  expectedStartTime: '',
  endTime: '',
})

const rules = {
  name: [{ required: true, message: '任务名称不能为空', trigger: 'blur' }],
  description: [{ required: true, message: '任务描述不能为空', trigger: 'blur' }],
  expectedStartTime: [{ required: true, message: '请选择预计开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择预计结束时间', trigger: 'change' }],
}
const formRef = ref(null)
const handleNext = async () => {
  ++active.value
  isXz.value = false
  if (active.value === 2) {
    getProjectList()
  }
  if (active.value === 3) {
    // 项目成员列表
    getPersonList()
  }
  // 任务fenfen
  if (active.value === 5) {
    // 创建任务接口
    // await nextTick()
    formRef.value.validate(async (valid) => {
      if (valid) {
        console.log('表单提交数据:', formData.value)
        await TaskAPI.captainAssignTask({
          projectId: projectID.value,
          nodeId: projectNodeId.value,
          studentId: personId.value,
          ...formData.value,
        }).then(async (res) => {
          formData.value = {
            name: '',
            description: '',
            expectedStartTime: '',
            endTime: '',
          }
          dialogTableVisible.value = false
          contentRef.value?.fetchPageData()
          ElMessage.success('创建任务成功')
        })
      } else {
        console.log('表单验证失败')
      }
    })
  }
}
const handlePrev = () => {
  if (active.value > 1) {
    active.value--
    isXz.value = false
  }
}
</script>

<style lang="less" scoped></style>
