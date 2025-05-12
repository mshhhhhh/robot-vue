<template>
  <el-dialog
    v-model="props.show"
    title="成员信息"
    width="800"
    v-if="props.type === 'detail'"
    :before-close="handleClose"
  >
    <div>
      <el-table :data="props.data">
        <el-table-column property="username" label="学号" />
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

        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-popover placement="left-start" width="600" trigger="click">
              <template #reference>
                <el-button type="text" @click="handleClick(scope.row)">查看任务</el-button>
              </template>
              <el-table :data="tableData" style="width: 100%">
                <el-table-column prop="name" label="名称" width="180" />
                <el-table-column prop="description" label="描述" />
                <el-table-column prop="status" label="状态">
                  <template #default="{ row }">
                    <el-tag :type="row.status === 0 ? 'success' : 'info'">
                      {{ row.status === 0 ? '进行中' : '已完成' }}
                    </el-tag>
                  </template>
                </el-table-column>
              </el-table>
            </el-popover>
            <el-button type="text" @click="handledelete(scope.row)" :disabled="props.status !== 0"
              >移出项目</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="handleClose"> 关闭 </el-button>
      </div>
    </template>
  </el-dialog>
  <el-dialog
    v-model="props.show"
    :title="props.type === 'edit' ? '修改项目信息' : '新增项目信息'"
    width="800"
    v-if="props.type === 'edit' || props.type === 'add'"
    :before-close="handleClose"
  >
    <div>
      <el-form :model="form" :rules="rules" ref="formRef">
        <el-form-item label="项目名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>

        <el-form-item label="项目人数" prop="num">
          <el-input v-model="form.num" />
        </el-form-item>

        <el-form-item label="项目简介" prop="introduction">
          <el-input v-model="form.introduction" />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="handleSubmit"> 确定 </el-button>
      </div>
    </template>
  </el-dialog>
  <el-dialog
    v-model="props.show"
    width="800"
    v-if="props.type === 'start'"
    :before-close="handleClose"
  >
    <el-steps :space="2000" :active="active" finish-status="success" align-center>
      <el-step title="选择队长" />
      <el-step title="设置项目节点" />
    </el-steps>
    <div v-if="active === 1">
      <!-- 设置队长 -->
      <el-table :data="props.data">
        <el-table-column property="id" label="id" v-show="false" />
        <el-table-column property="username" label="学号" />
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
        <el-table-column label="选择队长">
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
        <el-table-column prop="sort" label="节点序号（按步骤排列）" width="200" />
        <el-table-column prop="name" label="节点名称" width="250" />
        <el-table-column prop="description" label="节点描述" width="220" />
        <el-table-column label="操作">
          <template #default="scope">
            <el-button link type="primary" size="small" @click.prevent="deleteRow(scope.$index)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button class="mt-4" style="width: 100%" @click="onAddItem"> 添加项目节点 </el-button>
      <el-dialog
        v-model="innerVisible"
        width="500"
        title="输入节点信息"
        append-to-body
        :before-close="handleClose"
      >
        <div>
          <el-form :model="form1" :rules="rules1" ref="formRef1">
            <el-form-item label="节点序号" prop="sort">
              <el-input v-model="form1.sort" />
            </el-form-item>

            <el-form-item label="节点名称" prop="name">
              <el-input v-model="form1.name" />
            </el-form-item>

            <el-form-item label="节点描述" prop="description">
              <el-input v-model="form1.description" />
            </el-form-item>
          </el-form>
        </div>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" @click="handleAddItem"> 完成 </el-button>
          </div>
        </template>
      </el-dialog>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="handleNext" :disabled="!isXz">下一步 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import ProjectAPI from '@/api/project'
import { number } from 'echarts'
const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: '',
  },
  data: {
    type: Array,
    default: () => [
      {
        username: '2017010101',
        name: '张三',
        email: '123@123.com',
        mobile: '13812345678',
        gender: true,
        isCaptain: false,
      },
    ],
  },
  dataInfo: {
    type: Object,
    default: () => ({}),
  },
  id: {
    type: String,
    default: '',
  },
  status: {
    type: number,
    default: 0,
  },
})

const aa = ref([
  {
    id: 1,
    username: '2017010101',
    name: '张三',
    email: '123@123.com',
    mobile: '13812345678',
    gender: true,
    isCaptain: false,
  },
])
const emit = defineEmits(['close', 'update'])
const handleClose = () => {
  emit('close')
  form.name = ''
  form.num = ''
  form.introduction = ''
}

const formRef = ref()
const form = reactive({
  name: '',
  num: '',
  introduction: '',
})
watch(
  () => props.dataInfo,
  (newVal) => {
    form.name = newVal.name || ''
    form.num = newVal.num || ''
    form.introduction = newVal.introduction || ''
  },
  { immediate: true },
)
const rules = {
  name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  num: [{ required: true, message: '请输入项目人数', trigger: 'blur' }],
  introduction: [{ required: true, message: '请输入项目简介', trigger: 'blur' }],
}
const handleSubmit = () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      if (props.id) {
        await ProjectAPI.editProject(props.id, form)
        handleClose()
        emit('update')
        ElMessage({
          message: '修改成功',
          type: 'success',
        })
      } else {
        await ProjectAPI.addProject(form)
        handleClose()
        emit('update')
        ElMessage({
          message: '添加成功',
          type: 'success',
        })
      }
    } else {
      console.log('校验不通过')
    }
  })
}
const handledelete = (row) => {
  ProjectAPI.deleteMember(props.id, row.id)
    .then((res) => {
      console.log(res)
      ElMessage({
        message: '移出成功',
        type: 'success',
      })
      emit('update')
      handleClose()
    })
    .catch((err) => {
      console.log('err', err)
    })
}
const active = ref(1)
const now = new Date()
const projectNodes = ref([])
const innerVisible = ref(false)
const form1 = reactive({
  sort: '',
  name: '',
  description: '',
})
const rules1 = {
  sort: [{ required: true, message: '请输入节点序号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入节点名称', trigger: 'blur' }],
  description: [{ required: true, message: '请输入节点描述', trigger: 'blur' }],
}
const formRef1 = ref()
// 删除节点
const deleteRow = (index: number) => {
  projectNodes.value.splice(index, 1)
}
// 添加节点
const onAddItem = () => {
  innerVisible.value = true
}

const handleAddItem = () => {
  formRef1.value.validate(async (valid) => {
    if (valid) {
      now.setDate(now.getDate() + 1)
      projectNodes.value.push({ ...form1 })
      innerVisible.value = false
      ElMessage({
        message: '添加成功',
        type: 'success',
      })
      isXz.value = true
      setTimeout(() => {
        form1.sort = ''
        form1.name = ''
        form1.description = ''
      }, 200)
    } else {
      console.log('校验不通过')
    }
  })
}
// 选择队长
const isXz = ref(false)
const xuanze = (item) => {
  console.log(item.id, props.id)
  ProjectAPI.setLeader(props.id, item.id)
    .then((res) => {
      ElMessage({
        message: '设置成功',
        type: 'success',
      })
      isXz.value = true
    })
    .catch((err) => {
      console.log('err', err)
    })
}
// 下一步
const handleNext = () => {
  isXz.value = false
  ++active.value
  if (active.value === 3) {
    console.log('sdf', props.id)

    ProjectAPI.startProject(props.id, { projectNodes: projectNodes.value })
      .then((res) => {
        emit('close')
        ElMessage({
          message: '启动成功',
          type: 'success',
        })
        emit('update')
      })
      .catch((err) => {
        console.log('err', err)
      })
  }
}
const tableData = ref([])
const handleClick = async (row) => {
  await ProjectAPI.getPersonTask(props.id, row.id).then((res) => {
    console.log(res)
    tableData.value = res
  })
}
</script>
