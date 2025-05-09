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
        <el-table-column property="email" label="邮箱" width="150" />
        <el-table-column property="mobile" label="手机号" width="150" />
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
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import ProjectAPI from '@/api/project'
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
    default: () => [],
  },
  dataInfo: {
    type: Object,
    default: () => ({}),
  },
  id: {
    type: String,
    default: '',
  },
})
const emit = defineEmits(['close', 'update'])
const handleClose = () => {
  emit('close')
}

const tableData = ref([])
const handleClick = async (row) => {
  await ProjectAPI.getPersonTask(props.id, row.id).then((res) => {
    console.log(res)
    tableData.value = res
  })
}
</script>
