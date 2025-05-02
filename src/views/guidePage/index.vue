<script setup lang="ts">
import { ro } from 'element-plus/es/locale'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const router = useRouter()
const { t } = useI18n()
const text = computed(() => t('大学生机器人'))
const text1 = computed(() => t('创新创业团队信息管理系统'))
const handleClick = () => {
  router.push('/login')
}
</script>

<template>
  <div style="width: 100%" @click="handleClick">
    <div class="container1">
      <div class="content" :data-text="text">
        {{ text }}
      </div>
      <div class="content" :data-text="text1">
        {{ text1 }}
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.container1 {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #eff0f4;

  .content {
    color: #2e5c76;
    font-size: 98px;
    font-family: 'SourceHanSansCN-Bold' !important;
    font-weight: 600;
    position: relative;
    z-index: 2;

    &::after {
      content: attr(data-text);
      color: #000;
      position: absolute;
      left: 0;
      bottom: 0;
      transform: translate(-26px, 16px) skew(50deg) scaleY(0.6);
      z-index: 1;
      filter: blur(3px);
      mask-image: linear-gradient(transparent, #000);
    }
  }
}
</style>
