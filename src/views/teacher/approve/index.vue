<template>
  <div class="approve-page">
    <div class="container">
      <div class="content">
        <Card
          v-for="(item, index) in cardList"
          class="item"
          :url="item.url"
          :title="item.title"
          :key="index"
          @handleClick="handleClick"
        />
      </div>
    </div>
  </div>
  <el-dialog v-model="dialogVisible" fullscreen top="40vh" width="70%" draggable>
    <span>{{ Title }}</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="dialogVisible = false"> Confirm </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import card1 from '@/assets/images/login-bg.jpg'
import Card from './Card.vue'
const cardList = [
  {
    url: card1,
    title: '人员流动审批',
  },
  {
    url: card1,
    title: '设备借用审批',
  },
  {
    url: card1,
    title: '项目成员审批',
  },
]
const dialogVisible = ref(false)
const Title = ref('')
const handleClick = (title: string) => {
  console.log(title)
  Title.value = title
  dialogVisible.value = true
}
</script>

<style scoped lang="scss">
.approve-page {
  padding: 20px;
  display: flex;
  justify-content: center;
  width: 100%;
  height: 100%;

  background: repeating-linear-gradient(
      -1deg,
      rgba(0, 0, 0, 0.1) 0,
      rgba(0, 0, 0, 0.1) 1px,
      rgba(255, 255, 255, 0.1) 1px,
      rgba(255, 255, 255, 0.1) 2px,
      transparent 2px,
      transparent 10px
    ),
    repeating-linear-gradient(
      1deg,
      transparent 0,
      transparent 7px,
      rgba(255, 255, 255, 0.1) 7px,
      rgba(255, 255, 255, 0.1) 8px
    ),
    repeating-linear-gradient(
      0deg,
      transparent 0,
      transparent 12px,
      rgba(255, 255, 255, 0.2) 12px,
      rgba(255, 255, 255, 0.1) 13px
    ),
    repeating-linear-gradient(
      0deg,
      transparent 0,
      transparent 17px,
      rgba(0, 0, 0, 0.4) 17px,
      rgba(0, 0, 0, 0.4) 18px
    ),
    linear-gradient(
      135deg,
      hsla(200, 25%, 15%, 0.5) 0,
      hsla(200, 45%, 20%, 0.5) 0%,
      hsla(215, 30%, 45%, 0.5) 30%,
      hsla(215, 30%, 35%, 0.5) 50%,
      hsla(205, 25%, 45%, 0.5) 70%,
      hsla(200, 35%, 30%, 0.5) 100%
    ),
    linear-gradient(
      180deg,
      hsl(220, 5%, 35%) 0,
      hsl(230, 15%, 25%) 35%,
      hsl(245, 15%, 20%) 65%,
      hsl(220, 20%, 10%) 100%
    );
}
.container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  .content {
    width: 100%;
    max-width: 1300px;
    min-width: 900px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
