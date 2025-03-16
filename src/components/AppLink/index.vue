<!--这个组件是一个通用的链接组件，根据链接的类型（内部链接或外部链接）动态选择渲染为 <router-link> 或 <a> 标签。-->
<template>
  <component :is="linkType" v-bind="linkProps(to)">
    <slot />
  </component>
</template>

<script setup lang="ts">
defineOptions({
  name: 'AppLink',
  inheritAttrs: false,
})

import { isExternal } from '@/utils'

const props = defineProps({
  to: {
    type: Object,
    required: true,
  },
})

const isExternalLink = computed(() => {
  return isExternal(props.to.path || '')
})

const linkType = computed(() => (isExternalLink.value ? 'a' : 'router-link'))

const linkProps = (to: any) => {
  if (isExternalLink.value) {
    return {
      href: to.path,
      target: '_blank',
      rel: 'noopener noreferrer',
    }
  }
  return { to: to }
}
</script>
