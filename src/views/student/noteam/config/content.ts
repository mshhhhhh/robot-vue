import UserAPI from '@/api/user'

import type { IContentConfig } from '@/components/CURD/types'

const contentConfig: IContentConfig = {
  pageName: 'sys:user',
  table: {
    border: true, //表格是否带有边框
    highlightCurrentRow: true, //是否高亮当前行
  },
  pagination: {
    background: true,
    layout: '->,prev,pager,next,jumper,total,sizes',
    // pageSize: 10,
    pageSizes: [10, 20, 30, 50],
  },
  indexAction: function (params) {
    // 获取列表数据
    // 新增变量
    // params.flag = 2
    return UserAPI.getAllTeachers(params)
  },
  deleteAction: UserAPI.deleteByIds, //删除数据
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
    { label: '编号', align: 'center', prop: 'id', width: 100, show: false },
    // { label: '用户名', align: 'center', prop: 'username' },
    { label: '头像', align: 'center', prop: 'avatar', templet: 'image' },
    { label: '姓名', align: 'center', prop: 'name' },
    {
      label: '性别',
      align: 'center',
      prop: 'gender',
      templet: 'custom',
      slotName: 'gender',
    },
    // {
    //   label: '角色',
    //   align: 'center',
    //   prop: 'role',
    //   width: 120,
    //   columnKey: 'roleId',
    //   filters: [],
    //   filterMultiple: true,
    //   filterJoin: ',',
    //   async initFn(colItem) {
    //     colItem.filters = [
    //       {
    //         text: '教师',
    //         value: '2',
    //       },
    //       {
    //         text: '学生',
    //         value: '4',
    //       },
    //       {
    //         text: '队长',
    //         value: '3',
    //       },
    //     ]
    //   },
    // },
    {
      label: '手机号码',
      align: 'center',
      prop: 'mobile',
      templet: 'custom',
      slotName: 'mobile',
    },
    {
      label: '邮箱',
      align: 'center',
      prop: 'email',
      templet: 'custom',
      slotName: 'mobile',
    },
    {
      label: '状态',
      align: 'center',
      prop: 'status',
      templet: 'custom',
      slotName: 'status',
    },
    // { label: '创建时间', align: 'center', prop: 'createTime', width: 180 },
    {
      label: '操作',
      align: 'center',
      fixed: 'right',
      templet: 'tool',
      width: 250,
      operat: [
        {
          icon: 'Document',
          name: 'detail',
          text: '详情',
        },
        {
          name: 'jiaru',
          type: 'success',
          icon: 'plus',
          text: '加入团队',
        },
        {
          name: 'kan',
          type: 'danger',
          icon: 'UserFilled',
          text: '查看成员',
        },
      ],
    },
  ],
}

export default contentConfig
