<script setup lang="ts">
const props = defineProps({
  spanList: {
    type: Array,
    default: () => [],
  },
})
const emits = defineEmits(['handleClick'])
const Click = (title: string) => {
  console.log(title)
  emits('handleClick', title)
}
</script>

<template>
  <div style="width: 100%">
    <div class="container">
      <div class="content">
        <div
          v-for="(item, index) in props.spanList"
          :key="index"
          class="card"
          @click="Click(item.title)"
        >
          <div
            class="card-content"
            :style="`background-image: url(${item.url}); background-size: 100% 100%;`"
          >
            {{ item.title }}
          </div>

          <!-- <img :src="item.url" alt="" /> -->
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.card-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  color: #221d1d;
  font-size: 24px;
  font-weight: bold;
}
.container {
  width: 100%;
  // height: 400px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 100px 0 60px;
  position: relative;

  .content {
    display: flex;
    justify-content: center;
    align-items: center;
    transform-style: preserve-3d;
    perspective: 900px;

    .card {
      width: 300px;
      height: 350px;
      margin: 20px;
      transform: rotateY(0);
      transition: 0.3s;
      border-radius: 6px;
      border: 5px solid #fff;
      cursor: pointer;
      position: relative;

      img {
        width: 100%;
        object-fit: cover;
      }

      &:hover {
        transform: rotateY(0) scale(1.25) !important;
        box-shadow: 0 10px 20px rgba(255, 255, 255, 0.6);

        & ~ .card {
          transform: rotateY(-25deg);
        }
      }
    }

    &:hover {
      .card {
        transform: rotateY(25deg);
      }
    }
  }
}
</style>
