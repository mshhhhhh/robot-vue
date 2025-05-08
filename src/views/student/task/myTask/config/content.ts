import TaskAPI from '@/api/task'

import type { IContentConfig } from '@/components/CURD/types'

const contentConfig: IContentConfig = {
  pageName: 'sys:user',
  table: {
    border: true, //表格是否带有边框
    highlightCurrentRow: true, //是否高亮当前行
  },
  pagination: {
    background: true,
    layout: '->,prev,pager,next,jumper,total',
    // pageSize: 10,
    pageSizes: [10, 20, 30, 50],
  },
  indexAction: function (params) {
    // 获取列表数据
    // 新增变量
    return TaskAPI.getPage(params)
  },
  // deleteAction: UserAPI.deleteByIds, //删除数据
  // importAction(file) {
  //   return UserAPI.import(1, file);
  // },
  // exportAction: UserAPI.export,
  // importTemplate: UserAPI.downloadTemplate,
  importsAction(data) {
    // 模拟导入数据
    console.log('importsAction', data)
    return Promise.resolve()
  },
  // exportsAction: async function (params) {
  //   // 模拟获取到的是全量数据
  //   // const res = await UserAPI.getPage(params);
  //   // console.log("exportsAction", res.list);
  //   //模拟接口获取全部数据
  //   return res.list
  // },
  pk: 'id',
  toolbar: ['export'],
  defaultToolbar: ['refresh', 'filter', 'search'],
  cols: [
    { type: 'selection', width: 50, align: 'center' },
    { label: '编号', align: 'center', prop: 'id', show: false },
    { label: '项目名称', align: 'center', prop: 'projectName', width: 100, },
    { label: '项目节点', align: 'center', prop: 'nodeName', width: 100, },
    { label: '任务名', align: 'center', prop: 'name', width: 100 },
    {
      label: '任务描述',
      align: 'center',
      prop: 'description',
      width: 200
    },
    {
      label: '任务状态',
      align: 'center',
      prop: 'status',
      width: 200,
      templet: 'custom',
      slotName: 'gender',
    },
    // {
    //   label: '任务状态',
    //   align: 'center',
    //   prop: 'status',
    //   width: 120,
    //   columnKey: 'status',
    //   filters: [],
    //   filterMultiple: true,
    //   filterJoin: ',',
    //   async initFn(colItem) {
    //     colItem.filters = [
    //       {
    //         text: '未开始',
    //         value: '0',
    //       },
    //       {
    //         text: '进行中',
    //         value: '1',
    //       },
    //       {
    //         text: '已完成',
    //         value: '2',
    //       },
    //     ]
    //   },
    // },
    {
      label: '预计开始时间',
      align: 'center',
      prop: 'expectedStartTime',
      templet: 'custom',
      slotName: 'mobile',
      width: 200,
    },
    {
      label: '实际开始时间',
      align: 'center',
      prop: 'actualStartTime',
      templet: 'custom',
      slotName: 'mobile',
      width: 200,
    },
    {
      label: '结束时间',
      align: 'center',
      prop: 'endTime',
      width: 200,
    },
    { label: '完成时间', align: 'center', prop: 'finishTime', width: 200 },
    {
      label: '操作',
      align: 'center',
      fixed: 'right',
      width: 150,
      templet: 'tool',
      operat: [
        {
          icon: 'Document',
          name: 'start',
          text: '开始',
        },
        {
          icon: 'Document',
          name: 'end',
          text: '完成',
        },
      ],
    },
  ],
}

export default contentConfig
