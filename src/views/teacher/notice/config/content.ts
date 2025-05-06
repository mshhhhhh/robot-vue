import NoticeAPI from '@/api/notice'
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
    console.log('indexActi通知on', params)

    return NoticeAPI.getPage(params)
  },
  deleteAction: NoticeAPI.delete, //删除数据
  // importAction(file) {
  //   return UserAPI.import(1, file);
  // },
  // exportAction: UserAPI.export,
  // importTemplate: UserAPI.downloadTemplate,
  // importsAction(data) {
  //   // 模拟导入数据
  //   console.log('importsAction', data)
  //   return Promise.resolve()
  // },
  // exportsAction: async function (params) {
  //   // 模拟获取到的是全量数据
  //   // const res = await UserAPI.getPage(params);
  //   // console.log("exportsAction", res.list);
  //   //模拟接口获取全部数据

  //   return res.list
  // },
  pk: 'id',
  toolbar: ['delete', 'export'],
  defaultToolbar: ['refresh', 'filter', 'search'],
  cols: [
    { type: 'selection', width: 50, align: 'center' },
    { label: '编号', align: 'center', prop: 'id', width: 100, show: false },
    { label: '通知标题', align: 'center', prop: 'title' },
    { label: '发布人姓名', align: 'center', prop: 'publisherName' },
    { label: '发布时间', align: 'center', prop: 'publishTime' },
    { label: '通知内容', align: 'center', prop: 'content' },
    {
      label: '操作',
      align: 'center',
      fixed: 'right',
      width: 280,
      templet: 'tool',
      operat: ['delete'],
    },
  ],
}

export default contentConfig
