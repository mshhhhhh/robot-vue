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
    // 获取列表数据
    console.log('indexAction分页获取数据', params)

    return UserAPI.getPage(params)
  },
  deleteAction: UserAPI.deleteByIds,//删除数据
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
  exportsAction: async function (params) {
    // 模拟获取到的是全量数据
    // const res = await UserAPI.getPage(params);
    // console.log("exportsAction", res.list);
    //模拟接口获取全部数据
    const res = {
      list: [
        {
          id: '1',
          username: '20030501',
          avatar: 'https://foruda.gitee.com/images/1723603502796844527/03cdca2a_716974.gif',
          nickname: '王五',
          gender: 1,
          roleNames: '老师',
          mobile: '18812345678',
          email: '2963583735@qq.com',
          status: 0,
          createTime: '2019/10/10 13:41',
        },
        {
          id: '2',
          username: '20030502',
          avatar: 'https://foruda.gitee.com/images/1723603502796844527/03cdca2a_716974.gif',
          nickname: '张三',
          gender: 1,
          roleNames: '老师',
          mobile: '18812345679',
          email: '2963583738@qq.com',
          status: 0,
          createTime: '2019/10/10 13:41',
        },
        {
          id: '3',
          username: '20030503',
          avatar: 'https://foruda.gitee.com/images/1723603502796844527/03cdca2a_716974.gif',
          nickname: '李四',
          gender: 1,
          roleNames: '学生',
          mobile: '18812345677',
          email: '2963583732@qq.com',
          status: 0,
          createTime: '2019/10/10 13:41',
        },
        {
          id: '4',
          username: '20030504',
          avatar: 'https://foruda.gitee.com/images/1723603502796844527/03cdca2a_716974.gif',
          nickname: '啊啊',
          gender: 0,
          roleNames: '学生',
          mobile: '18812345671',
          email: '2963583731@qq.com',
          status: 1,
          createTime: '2019/10/10 13:41',
        },
        {
          id: '5',
          username: '20030505',
          avatar: 'https://foruda.gitee.com/images/1723603502796844527/03cdca2a_716974.gif',
          nickname: '额嗯',
          gender: 1,
          roleNames: '队长',
          mobile: '18812345670',
          email: '2963583730@qq.com',
          status: 0,
          createTime: '2019/10/10 13:41',
        },
      ],
      total: 3,
    }
    return res.list
  },
  pk: 'id',
  toolbar: ['delete', 'export'],
  defaultToolbar: ['refresh', 'filter', 'search'],
  cols: [
    { type: 'selection', width: 50, align: 'center' },
    { label: '编号', align: 'center', prop: 'id', width: 100, show: false },
    { label: '用户名', align: 'center', prop: 'username' },
    { label: '头像', align: 'center', prop: 'avatar', templet: 'image' },
    { label: '姓名', align: 'center', prop: 'nickname', width: 120 },
    {
      label: '性别',
      align: 'center',
      prop: 'gender',
      width: 80,
      templet: 'custom',
      slotName: 'gender',
    },
    // { label: "部门", align: "center", prop: "deptName", width: 120 },
    {
      label: '角色',
      align: 'center',
      prop: 'roleNames',
      width: 120,
      columnKey: 'roleIds',
      filters: [],
      filterMultiple: true,
      filterJoin: ',',
      async initFn(colItem) {
        colItem.filters=[{
          text: "老师",
          value: "1",
        }, {
          text: "学生",
          value: "2",
        }, {
          text: "队长",
          value: "3",
        }]
        // const roleOptions = await RoleAPI.getOptions();
        // colItem.filters = roleOptions.map((item) => {
        //   return { text: item.label, value: item.value };
        // });
      },
    },
    {
      label: '手机号码',
      align: 'center',
      prop: 'mobile',
      templet: 'custom',
      slotName: 'mobile',
      width: 150,
    },
    {
      label: '邮箱',
      align: 'center',
      prop: 'email',
      templet: 'custom',
      slotName: 'mobile',
      width: 200,
    },
    {
      label: '状态',
      align: 'center',
      prop: 'status',
      templet: 'custom',
      slotName: 'status',
    },
    { label: '创建时间', align: 'center', prop: 'createTime', width: 180 },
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
        {
          name: 'reset_pwd',
          auth: 'password:reset',
          icon: 'refresh-left',
          text: '重置密码',
        },
      ],
    },
  ],
}

export default contentConfig
