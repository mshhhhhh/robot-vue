// import UserAPI, { type UserForm } from "@/api/system/user";
import type { IModalConfig } from "@/components/CURD/types";
import { DeviceEnum } from "@/enums/DeviceEnum";
import { useAppStore } from "@/store";

const modalConfig: IModalConfig = {
  pageName: "sys:user",
  component: "drawer",
  drawer: {
    title: "修改用户信息",
    size: useAppStore().device === DeviceEnum.MOBILE ? "80%" : 500,
  },
  pk: "id",
  // formAction: function (data) {
  //   return UserAPI.update(data.id as number, data);
  // },
  beforeSubmit(data) {
    console.log("提交之前处理", data);
  },
  formItems: [
    {
      label: "用户名",
      prop: "username",
      rules: [{ required: true, message: "用户名不能为空", trigger: "blur" }],
      type: "input",
      attrs: {
        placeholder: "无",
        readonly: true,
      },

    },
    {
      label: "姓名",
      prop: "name",
      rules: [{ required: true, message: "姓名不能为空", trigger: "blur" }],
      type: "input",
      attrs: {
        placeholder: "无",
      },
    },
    {
      type: "radio",
      label: "性别",
      prop: "gender",
      options: [{ label: "男", value: 1 }, { label: "女", value: 0 }],
      initialValue: 1,
      rules: [{ required: true, message: "性别不能为空", trigger: "blur" }],
    },
    {
      label: "角色",
      prop: "roleIds",
      rules: [{ required: true, message: "用户角色不能为空", trigger: "blur" }],
      type: "select",
      attrs: {
        placeholder: "无",
        multiple: true,
      },
      options: [{ label: "教师", value: 2 }, { label: "学生", value: 4 }, { label: "队长", value: 3 }],
      initialValue: [],
    },
    {
      type: "input",
      label: "手机号码",
      prop: "mobile",
      rules: [
        {
          required: true,
          message: "手机号码不能为空",
          trigger: "blur",
        },
        {
          pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
          message: "请输入正确的手机号码",
          trigger: "blur",
        },
      ],
      attrs: {
        placeholder: "无",
        maxlength: 11,
      },
    },
    {
      label: "邮箱",
      prop: "email",
      rules: [
        {
          required: true,
          message: "邮箱不能为空",
          trigger: "blur",
        },
        {
          pattern: /\w[-\w.+]*@([A-Za-z0-9][-A-Za-z0-9]+\.)+[A-Za-z]{2,14}/,
          message: "请输入正确的邮箱地址",
          trigger: "blur",
        },
      ],
      type: "input",
      attrs: {
        placeholder: "无",
        maxlength: 50,
      },
    },
    {
      label: "状态",
      prop: "status",
      type: "switch",
      attrs: {
        activeText: "启用",
        inactiveText: "禁用",
        activeValue: 1,
        inactiveValue: 0,
      },
    },
    {
      label: "负责教师",
      prop: "teacherName",
      type: "input",
      attrs: {
        placeholder: "无",
      },
    },
    {
      label: "学院",
      prop: "institute",
      type: "input",
      attrs: {
        placeholder: "无",
      },
    },
    {
      label: "专业",
      prop: "major",
      type: "input",
      attrs: {
        placeholder: "无",
      },
    },
    {
      label: "班级",
      prop: "grade",
      type: "input",
      attrs: {
        placeholder: "无",
      },
    },
    {
      label: "个人简介",
      prop: "introduction",
      type: "input",
      attrs: {
        placeholder: "无",
        type: "textarea",
        maxlength: '500',
        showWordlimit: true,
      },
    },
  ],
};

export default reactive(modalConfig);
