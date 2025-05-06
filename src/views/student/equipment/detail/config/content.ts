import ResourceAPI from '@/api/equipment'
import type { IContentConfig } from '@/components/CURD/types'

const contentConfig: IContentConfig = {
  pageName: 'sys:user',
  table: {
    border: true, //表格是否带有边框
    highlightCurrentRow: true, //是否高亮当前行
  },
  pagination: {
    background: true,
    layout: '->,total, prev, pager, next, jumper',
    pageSize: 20,
    pageSizes: [20, 40, 60, 80],
  },
  indexAction: function (params) {
    return ResourceAPI.getPage(params)
  },
  deleteAction: ResourceAPI.delete,
  importAction(file) {
    return ResourceAPI.import(file)
  },
  // exportAction: UserAPI.export,
  importTemplate: ResourceAPI.template,
  // exportsAction: async function (params) {
  //   // 模拟获取到的是全量数据
  //   const res = await UserAPI.getPage(params);
  //   console.log("exportsAction", res.list);
  //   return res.list;
  // },
  pk: 'id',
  toolbar: ['export'],
  defaultToolbar: ['refresh', 'filter', 'search'],
  cols: [
    // { type: 'selection', width: 50, align: 'center' },
    { label: '编号', align: 'center', prop: 'id', show: false },
    { label: '设备名称', align: 'center', prop: 'name' },
    { label: '存放位置', align: 'center', prop: 'location' },
    { label: '总数量', align: 'center', prop: 'number' },
    {
      label: '剩余数量',
      align: 'center',
      prop: 'remainNum',
    },
    {
      label: '是否为消耗品',
      align: 'center',
      prop: 'isSupplies',
      templet: 'custom',
      slotName: 'status',
    },
    { label: '录入时间', align: 'center', prop: 'createTime' },
    { label: '更新时间', align: 'center', prop: 'updateTime' },
    {
      label: '操作',
      align: 'center',
      fixed: 'right',
      width: 180,
      templet: 'tool',
      operat: [
        {
          name: 'record',
          auth: 'password:reset',
          icon: 'Tickets',
          text: '借用设备',
        },
      ],
    },
  ],
}

export default contentConfig
