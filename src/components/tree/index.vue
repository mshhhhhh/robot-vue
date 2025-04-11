<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as G6 from '@antv/g6'
import { textAddLineBreak } from '@/utils/tree'
import searchConfig from "./config/search";
import usePage from "@/components/CURD/usePage";
const padding = 6
const fontSize = 6
const lineHeight = 9

const containerRef = ref(null)
let graph = null

// 注册自定义的每个块的图形
G6.registerNode(
  'custom-node',
  {
    drawShape: (cfg, group) => {
      if (cfg && group) {
        let bgColor = '#fff' //默认节点背景色
        let titleColor = '#0d1b3f' //默认节点标题颜色
        let codeColor = '#6e768c' //默认节点编码颜色
        switch (cfg.level) {
          // 1层节点
          case 1:
            bgColor = '#3b4fcc'
            titleColor = '#fff'
            codeColor = '#fff'
            break
          // 2层节点
          case 2:
            bgColor = '#86B6F6'
            break
        }
        // 添加最外层的矩形框
        const box = group.addShape('rect', {
          attrs: {
            fill: bgColor,
            stroke: bgColor,
            radius: 6,
          },
          name: 'box-shape',
        })
        // 添加标题(每行20个字符)
        const text = textAddLineBreak(`${cfg.title}`, 20)
        const title = group.addShape('text', {
          attrs: {
            text,
            fontSize,
            lineHeight,
            fontWeight: 500,
            textAlign: 'left',
            textBaseline: 'middle',
            fill: titleColor,
          },
          capture: false, // 不接受鼠标事件
          name: 'title-shape',
        })
        const titleBox = title.getBBox()
        // 根据标题显示的宽高调整标题的位置
        title.attr({
          x: -titleBox.width / 2,
          y: 0,
        })
        const rows = Math.floor((titleBox.height - fontSize) / lineHeight) + 1 // 标题行数
        let y = titleBox.height
        if (rows <= 1) {
          y += 4
        } else {
          y -= Math.ceil((rows - 2) * 4)
        }

        let maxWidth = titleBox.width
        let totalHeight = titleBox.height
        let currentY = y // 初始 Y
        // 添加 code
        const code = group.addShape('text', {
          attrs: {
            text: cfg.code,
            x: 0,
            y: currentY,
            fontSize,
            lineHeight,
            textAlign: 'center',
            textBaseline: 'middle',
            fill: codeColor,
          },
          capture: false,
          name: 'code-shape',
        })
        const codeBox = code.getBBox()
        currentY += codeBox.height + 4
        maxWidth = Math.max(maxWidth, codeBox.width)
        totalHeight += codeBox.height + 4

        // 封装一个通用函数添加文本
        const addCodeText = (key, align = 'center') => {
          if (!cfg[key]) return { width: 0, height: 0 }

          // const x = -titleBox.width  - padding
          const textAlign = align
          const shape = group.addShape('text', {
            attrs: {
              text: cfg[key],
              x:0,
              y: currentY,
              fontSize,
              lineHeight,
              textAlign,
              textBaseline: 'middle',
              fill: codeColor,
            },
            capture: false,
            name: `${key}-shape`,
          })
          const box = shape.getBBox()
          currentY += box.height + 4
          totalHeight += box.height + 4
          maxWidth = Math.max(maxWidth, box.width)
          return box
        }

        // 添加 code1 ~ code6
        addCodeText('code1')
        addCodeText('code2')
        addCodeText('code3')
        addCodeText('code4')
        addCodeText('code5')
        addCodeText('code6')

        // 更新 box 尺寸
        box.attr({
          x: -maxWidth / 2 - padding,
          y: -titleBox.height / 2 - padding,
          width: maxWidth + padding * 2,
          height: Math.ceil(totalHeight + padding * 2 + rows),
        })
        // 非第1层且有字节的要增加展开收起按钮
        if (cfg.level > 1 && cfg.children && cfg.children.length > 0) {
          // 添加展开收起按钮的边框
          group.addShape('circle', {
            attrs: {
              x: 0,
              y: y + 10,
              r: 6,
              fill: '#fff',
              stroke: '#cfd1d9',
              lineWidth: 0.5,
              cursor: 'pointer',
            },
            name: 'collapse-icon',
          })
          if (group.cfg?.item) {
            const { collapsed } = group.cfg.item.getModel()
            // 添加展开收起按钮在默认展开时显示的图标
            group.addShape('marker', {
              attrs: {
                x: 0,
                y: y + 10,
                r: 2, // 必须要有，否则拖动时会有残影
                fill: '#fff',
                stroke: '#0d1b3f',
                cursor: 'pointer',
                symbol: (x, y, r) => {
                  return [
                    ['M', x - r, y + r / 2],
                    ['L', x, y - r / 2],
                    ['L', x + r, y + r / 2],
                  ]
                },
              },
              visible: !collapsed,
              capture: false, // 不接受鼠标事件
              name: 'collapse-marker',
            })
            // 添加展开收起按钮在收起时显示的数字
            group.addShape('text', {
              attrs: {
                text: cfg.children.length,
                x: 0,
                y: y + 10.5,
                fontSize,
                lineHeight,
                textAlign: 'center',
                textBaseline: 'middle',
                fill: '#0d1b3f',
                cursor: 'pointer',
              },
              visible: !!collapsed,
              capture: false, // 不接受鼠标事件
              name: 'num-text',
            })
          }
        }
        return box
      }
      return null
    },
    setState: (name, value, item) => {
      if (name === 'collapsed') {
        const group = item?.getContainer()
        if (group) {
          const expandMarker = group.find((e) => e.get('name') === 'collapse-marker')
          expandMarker?.set('visible', !value)
          const numText = group.find((e) => e.get('name') === 'num-text')
          numText?.set('visible', value)
        }
      }
    },
  },
  'single-node',
)

const getData = () => {
  const data = {
    id: 'ID1',
    level: 1,
    title: '所有项目',
    children: [
      {
        id: 'ID11',
        level: 2,
        title: '项目1',
        code: '进行中',
        children: [
          {
            id: 'ID111',
            level: 3,
            title: '负责教师：老师1',
            code: '手机号：15840233696',
            children: [
              {
                id: 'ID1111',
                level: 4,
                title: '项目队长：学生1',
                code: '负责任务：晒豆干法式复古',
                children: [
                  {
                    id: 'ID11111',
                    level: 5,
                    title: '个人信息',
                    code1: '学号：123456',
                    code2: '学院：分工表',
                    code3: '专业：半岛华府',
                    code4: '班级：1201',
                    code5: '手机号：1234567890123',
                    code6: '个人简介：1234567890@qq.com',
                  },
                ],
              },
              {
                id: 'ID1112',
                level: 4,
                title: '项目成员：学生2',
                code: '负责任务：不符合刚开始东方闪电',
              },
            ],
          },
          {
            id: 'ID112',
            level: 3,
            title: '负责教师：老师2',
            code: '100665756756786657',
            children: [
              {
                id: 'ID1121',
                level: 4,
                title: '成员：学生3',
                code: '100665756756786657',
              },
              {
                id: 'ID1122',
                level: 4,
                title: '成员：学生4',
                code: '100665756756786657',
              },
              {
                id: 'ID1123',
                level: 4,
                title: '成员：学生5',
                code: '100665756756786657',
              },
            ],
          },
        ],
      },
      {
        id: 'ID12',
        level: 2,
        title: '项目2',
        code: '已归档',
        children: [
          {
            id: 'ID121',
            level: 3,
            title: '负责教师：老师1',
            code: '100665756756786657',
            children: [
              {
                id: 'ID1211',
                level: 4,
                title: '成员：学生1',
                code: '负责任务',
              },
              {
                id: 'ID1212',
                level: 4,
                title: '成员：学生2',
                code: '负责任务',
              },
            ],
          },
          {
            id: 'ID122',
            level: 3,
            title: '负责教师：老师2',
            code: '100665756756786657',
            children: [
              {
                id: 'ID1221',
                level: 4,
                title: '成员：学生3',
                code: '100665756756786657',
              },
              {
                id: 'ID1222',
                level: 4,
                title: '成员：学生4',
                code: '100665756756786657',
              },
              {
                id: 'ID1223',
                level: 4,
                title: '成员：学生5',
                code: '100665756756786657',
              },
            ],
          },
        ],
      },
    ],
  }

  if (graph) {
    graph.data(data)
    graph.off('node:click').on('node:click', (e) => {
      if (e.target.get('name') === 'collapse-icon') {
        e.item.getModel().collapsed = !e.item.getModel().collapsed
        graph.setItemState(e.item, 'collapsed', e.item.getModel().collapsed)
        graph.layout()
      }
    })
    graph.render()
  }
}

const createGraph = () => {
  if (containerRef.value) {
    const width = containerRef.value.clientWidth || 500
    const height = containerRef.value.clientHeight || 300
    if (!graph) {
      graph = new G6.TreeGraph({
        container: containerRef.value,
        width,
        height,
        fitView: true, // 开启自适应画布大小
        fitViewPadding: 80, // 自适应时四周的边距
        modes: {
          default: ['drag-canvas', 'zoom-canvas', 'drag-node'],
        },
        defaultNode: {
          type: 'custom-node',
        },
        defaultEdge: {
          type: 'cubic-vertical',
          style: {
            stroke: '#cfd1d9',
            lineWidth: 1,
            endArrow: {
              path: G6.Arrow.circle(2, 0),
              d: 0,
              fill: '#cfd1d9',
            },
          },
        },
        layout: {
          type: 'compactBox',
          direction: 'TB',
          getId: (d) => {
            return d.id
          },
          getVGap: () => 22,
          getHGap: () => 60,
        },
      })
    }
  }
}

const onResize = () => {
  if (!graph || graph.get('destroyed') || !containerRef.value) return
  graph.changeSize(containerRef.value.clientWidth, containerRef.value.clientHeight)
  graph.fitView()
}

onMounted(() => {
  createGraph()
  getData()
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', onResize)
})


const {
  searchRef,
  contentRef,
  editModalRef,
  // handleQueryClick,
  // handleResetClick,
  handleExportClick,
  handleSearchClick,
  handleSubmitClick,
  handleFilterChange,
} = usePage();
const handleQueryClick=(queryParams)=>{
  console.log('数搜索老师',queryParams)
  const data = {
    id: 'ID1',
    level: 1,
    title: '张三',
    children: [
      {
        id: 'ID11',
        level: 2,
        title: '项目1',
        code: '进行中',
        children: [
              {
                id: 'ID111',
                level: 3,
                title: '项目队长：学生1',
                code: '负责任务：晒豆干法式复古',
                children: [
                  {
                    id: 'ID1111',
                    level: 4,
                    title: '个人信息',
                    code1: '学号：123456',
                    code2: '学院：分工表',
                    code3: '专业：半岛华府',
                    code4: '班级：1201',
                    code5: '手机号：1234567890123',
                    code6: '个人简介：1234567890@qq.com',
                  },
                ],
              },
              {
                id: 'ID112',
                level: 3,
                title: '项目成员：学生2',
                code: '负责任务：不符合刚开始东方闪电',
              },
            ],
      },
      {
        id: 'ID12',
        level: 2,
        title: '项目2',
        code: '已归档',
        children: [
              {
                id: 'ID121',
                level: 3,
                title: '成员：学生1',
                code: '负责任务',
              },
              {
                id: 'ID122',
                level: 3,
                title: '成员：学生2',
                code: '负责任务',
              },
            ],
      },
    ],
  }
  graph.changeData(data)
}
const handleResetClick=()=>{
  console.log('handleResetClick')
  const data = {
    id: 'ID1',
    level: 1,
    title: '所有项目',
    children: [
      {
        id: 'ID11',
        level: 2,
        title: '项目1',
        code: '进行中',
        children: [
          {
            id: 'ID111',
            level: 3,
            title: '负责教师：老师1',
            code: '手机号：15840233696',
            children: [
              {
                id: 'ID1111',
                level: 4,
                title: '项目队长：学生1',
                code: '负责任务：晒豆干法式复古',
                children: [
                  {
                    id: 'ID11111',
                    level: 5,
                    title: '个人信息',
                    code1: '学号：123456',
                    code2: '学院：分工表',
                    code3: '专业：半岛华府',
                    code4: '班级：1201',
                    code5: '手机号：1234567890123',
                    code6: '个人简介：1234567890@qq.com',
                  },
                ],
              },
              {
                id: 'ID1112',
                level: 4,
                title: '项目成员：学生2',
                code: '负责任务：不符合刚开始东方闪电',
              },
            ],
          },
          {
            id: 'ID112',
            level: 3,
            title: '负责教师：老师2',
            code: '100665756756786657',
            children: [
              {
                id: 'ID1121',
                level: 4,
                title: '成员：学生3',
                code: '100665756756786657',
              },
              {
                id: 'ID1122',
                level: 4,
                title: '成员：学生4',
                code: '100665756756786657',
              },
              {
                id: 'ID1123',
                level: 4,
                title: '成员：学生5',
                code: '100665756756786657',
              },
            ],
          },
        ],
      },
      {
        id: 'ID12',
        level: 2,
        title: '项目2',
        code: '已归档',
        children: [
          {
            id: 'ID121',
            level: 3,
            title: '负责教师：老师1',
            code: '100665756756786657',
            children: [
              {
                id: 'ID1211',
                level: 4,
                title: '成员：学生1',
                code: '负责任务',
              },
              {
                id: 'ID1212',
                level: 4,
                title: '成员：学生2',
                code: '负责任务',
              },
            ],
          },
          {
            id: 'ID122',
            level: 3,
            title: '负责教师：老师2',
            code: '100665756756786657',
            children: [
              {
                id: 'ID1221',
                level: 4,
                title: '成员：学生3',
                code: '100665756756786657',
              },
              {
                id: 'ID1222',
                level: 4,
                title: '成员：学生4',
                code: '100665756756786657',
              },
              {
                id: 'ID1223',
                level: 4,
                title: '成员：学生5',
                code: '100665756756786657',
              },
            ],
          },
        ],
      },
    ],
  }
  graph.changeData(data)
}
</script>



<template>
  <div class="echart" ref="containerRef">
  <div class="search-box">
     <!-- 搜索组件 -->
     <page-search
      ref="searchRef"
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    />

  </div>
  </div>
</template>

<style scoped lang="scss">
:deep(.el-card__body){
  background-color: transparent;
  border: none;
}
:deep(.el-card ){
  background-color: transparent;
  border: none;
}
.echart {
  width: 100%;
  height: 100%;
  position: relative;
}
.search-box{
  position: absolute;
  top: 0;
  left: 0;
}
</style>
