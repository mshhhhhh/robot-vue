<template>
  <div style="padding: 20px 20px 0 20px">
    <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />
  </div>

  <div class="record-container" v-infinite-scroll="load"  style="overflow: auto">
    <el-timeline >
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
            <el-descriptions
              :title="`审批单号: ${item1.id}`"
              direction="vertical"
              border
              style="margin-top: 20px"
            >
              <template #extra>
                <el-button type="danger" :disabled="item1.status === '已归还'">催还</el-button>
              </template>
              <el-descriptions-item :rowspan="2" :width="140" label="头像" align="center">
                <el-image style="width: 100px; height: 100px" :src="item1.avatar" />
              </el-descriptions-item>
              <el-descriptions-item label="姓名">{{ item1.name }}</el-descriptions-item>
              <el-descriptions-item label="电话"
                >{{ item1.phone }}
                <copy-button
                    :text="item1.phone"
                  style="margin-left: 2px"
              /></el-descriptions-item>
              <el-descriptions-item label="负责老师"
                ><el-tag size="small" type="warning">{{ item1.teacher }}</el-tag></el-descriptions-item
              >
              <el-descriptions-item label="学号"> {{ item1.studentNum }} </el-descriptions-item>
              <el-descriptions-item label="设备名称"> {{ item1.device }} </el-descriptions-item>
              <el-descriptions-item label="是否为消耗品">
                <el-tag size="small" type="danger">{{ item1.consumable }}</el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="借用数量">
                <el-tag size="small">{{ item1.borrowNum }}</el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="借用时间"> {{ item1.borrowTime }} </el-descriptions-item>
              <el-descriptions-item label="预计归还时间">
                {{ item1.predictTime }}
              </el-descriptions-item>
              <el-descriptions-item label="实际归还时间">
                {{ item1.returnTime }}
              </el-descriptions-item>
              <el-descriptions-item label="借用状态"> {{ item1.status }} </el-descriptions-item>
              <el-descriptions-item label="借用原因"> {{ item1.reason }} </el-descriptions-item>
            </el-descriptions>
          </el-card>
        </div>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>

<script setup>
import usePage from '@/components/CURD/usePage'
import searchConfig from './config/search'
const { searchRef, handleQueryClick, handleResetClick } = usePage()
const dataList = [
  {
    date: '2024-05-01',
    list: [
      {
        id: 1,
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        name: '张三',
        phone: '18100000000',
        teacher: '李四',
        studentNum: '20030506',
        device: '电子秤',
        consumable: '是',
        borrowNum: '7',
        borrowTime: '2024-05-01',
        predictTime: '2024-06-01',
        returnTime: '2024-06-01',
        status: '未归还',
        reason: '借用电子秤',
      },
      {
        id: 2,
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        name: '张三',
        phone: '18100000000',
        teacher: '李四',
        studentNum: '20030506',
        device: '电子秤',
        consumable: '是',
        borrowNum: '7',
        borrowTime: '2024-05-01',
        predictTime: '2024-06-01',
        returnTime: '2024-06-01',
        status: '未归还',
        reason: '借用电子秤',
      },
      {
        id: 3,
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        name: '张三',
        phone: '18100000000',
        teacher: '李四',
        studentNum: '20030506',
        device: '电子秤',
        consumable: '是',
        borrowNum: '7',
        borrowTime: '2024-05-01',
        predictTime: '2024-06-01',
        returnTime: '2024-06-01',
        status: '未归还',
        reason: '借用电子秤',
      },
    ],
  },
  {
    date: '2024-05-02',
    list: [
      {
        id: 1,
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        name: '张三',
        phone: '18100000000',
        teacher: '李四',
        studentNum: '20030506',
        device: '电子秤',
        consumable: '是',
        borrowNum: '7',
        borrowTime: '2024-05-01',
        predictTime: '2024-06-01',
        returnTime: '2024-06-01',
        status: '未归还',
        reason: '借用电子秤',
      },
      {
        id: 2,
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        name: '张三',
        phone: '18100000000',
        teacher: '李四',
        studentNum: '20030506',
        device: '电子秤',
        consumable: '是',
        borrowNum: '7',
        borrowTime: '2024-05-01',
        predictTime: '2024-06-01',
        returnTime: '2024-06-01',
        status: '未归还',
        reason: '借用电子秤',
      },
    ],
  },
]
const load = () => {
  console.log('load');
}
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  box-sizing: border-box;
}

.record-container {
  margin: 20px;
  height: 750px;
  padding: 20px;
  background-color: #fff;
  :deep(.el-card) {
    width: 780px;
    margin-bottom: 10px;
  }
  :deep(.el-card:nth-child(odd)) {
    margin-right: 10px; /* 你可以根据需要调整右边距的值 */
  }
  :deep(.el-timeline-item__timestamp.is-top){
    font-size: 20px;
    font-weight: bold;
  }
}
</style>
