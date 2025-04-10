import AuthAPI, { type UserForm } from "@/api/auth";
import type { IModalConfig } from '@/components/CURD/types'


const modalConfig: IModalConfig = {
  pageName: 'sys:user',

  dialog: {
    title: '注册',
    width: '500px',
  },
  pk: 'id',
  formAction: function (data) {
    console.log('注册', data);

    return AuthAPI.register(data);
  },
  beforeSubmit(data) {
    console.log('提交之前处理', data)
  },
  formItems: [
    {
      label: '学号/工号',
      prop: 'username',
      rules: [
        { required: true, message: '学号/工号不能为空', trigger: 'blur' },
        {
          pattern: /^\d{5}$|^\d{10}$/,
          message: '只能是5位或10位数字',
          trigger: 'blur',
        },
      ],
      type: 'input',
      attrs: {
        placeholder: '请输入学号/工号',

      },
    },
    {
      label: '姓名',
      prop: 'name',
      rules: [{ required: true, message: '姓名不能为空', trigger: 'blur' }],
      type: 'input',
      attrs: {
        placeholder: '请输入姓名',
      },
    },
    {
      type: 'radio',
      label: '性别',
      prop: 'gender',
      options: [
        { label: '男', value: 1 },
        { label: '女', value: 0 },
      ],
      initialValue: 1,
      rules: [{ required: true, message: '性别不能为空', trigger: 'blur' }],
    },

    {
      type: 'input',
      label: '手机号码',
      prop: 'mobile',
      rules: [
        {
          required: true,
          message: '手机号码不能为空',
          trigger: 'blur',
        },
        {
          pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
          message: '请输入正确的手机号码',
          trigger: 'blur',
        },
      ],
      attrs: {
        placeholder: '请输入手机号',
        maxlength: 11,
      },
    },
    {
      label: '邮箱',
      prop: 'email',
      rules: [
        {
          required: true,
          message: '邮箱不能为空',
          trigger: 'blur',
        },
        {
          pattern: /\w[-\w.+]*@([A-Za-z0-9][-A-Za-z0-9]+\.)+[A-Za-z]{2,14}/,
          message: '请输入正确的邮箱地址',
          trigger: 'blur',
        },
      ],
      type: 'input',
      attrs: {
        placeholder: '请输入邮箱',
        maxlength: 50,
      },
    },
    {
      label: '密码',
      prop: 'password',
      rules: [
        { required: true, message: '密码不能为空', trigger: 'blur' },
        {
          pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,12}$/,
          message: '密码必须是8-12位字母和数字的组合',
          trigger: 'blur',
        },
      ],
      type: 'input',
      attrs: {
        placeholder: '请输入密码',

      },
    },
    {
      label: '学院',
      prop: 'institute',
      type: 'input',
      rules: [{ required: true, message: '学院不能为空', trigger: 'blur' }],
      attrs: {
        placeholder: '请输入学院',
      },
    },
    {
      label: '专业',
      prop: 'major',
      type: 'input',
      attrs: {
        placeholder: '请输入专业',
      },
    },
    {
      label: '班级',
      prop: 'grade',
      type: 'input',
      attrs: {
        placeholder: '请输入班级',
      },
    },
    {
      label: '个人简介',
      prop: 'introduction',
      type: 'input',
      attrs: {
        placeholder: '请输入个人简介',
        type: 'textarea',
        maxlength: '500',
        showWordlimit: true,
      },
    },
  ],
}

export default reactive(modalConfig)
