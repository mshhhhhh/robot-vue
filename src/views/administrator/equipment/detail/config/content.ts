import UserAPI from '@/api/user'
// import RoleAPI from "@/api/system/role";
// import type { UserPageQuery } from "@/api/system/user";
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
    return UserAPI.getPage(params)
  },
  // deleteAction: UserAPI.deleteByIds,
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
  //   const res = await UserAPI.getPage(params);
  //   console.log("exportsAction", res.list);
  //   return res.list;
  // },
  pk: 'id',
  toolbar: ['add', 'delete', 'import', 'export'],
  defaultToolbar: ['refresh', 'filter', 'search'],
  cols: [
    { type: 'selection', width: 50, align: 'center' },
    { label: '编号', align: 'center', prop: 'id', width: 100, show: false },
    { label: '设备名称', align: 'center', prop: 'username' },
    { label: '存放位置', align: 'center', prop: 'avatar', templet: 'image' },
    { label: '总数量', align: 'center', prop: 'nickname', width: 120 },
    {
      label: '剩余数量',
      align: 'center',
      prop: 'gender',
      width: 100,
    },
    {
      label: '是否为消耗品',
      align: 'center',
      prop: 'status',
      templet: 'custom',
      slotName: 'status',
    },
    { label: '录入时间', align: 'center', prop: 'createTime', width: 180 },
    { label: '更新时间', align: 'center', prop: 'createTime', width: 180 },
    {
      label: '操作',
      align: 'center',
      fixed: 'right',
      width: 280,
      templet: 'tool',
      operat: [
        {
          icon: 'Document',
          name: 'detail',
          text: '详情',
        },
        'edit',
        'delete',
      ],
    },
  ],
}

export default contentConfig
