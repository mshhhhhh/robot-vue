import ResourceAPI from "@/api/equipment";
import ApproveAPI from "@/api/approve"
import type { IModalConfig } from "@/components/CURD/types";
import { DeviceEnum } from "@/enums/DeviceEnum";
import { useAppStore } from "@/store";

const modalConfig: IModalConfig = {
  pageName: "sys:user",
  component: "drawer",
  drawer: {
    title: "借用设备",
    size: useAppStore().device === DeviceEnum.MOBILE ? "80%" : 500,
  },
  pk: "id",
  formAction: function (data) {
    console.log("借用设备", data);
    data.type = 2

    // 把 id 改成 resourceId
    data.resourceId = data.id
    delete data.id

    return ApproveAPI.startForm(data);
  },
  beforeSubmit(data) {
  },
  formItems: [
    {
      label: "借用天数",
      prop: "days",
      rules: [{ required: true, message: "借用天数不能为空", trigger: "blur" }],
      type: "input",
      attrs: {
        placeholder: "请输入借用天数",
      },
    },
    {
      label: "借用数量",
      prop: "num",
      rules: [{ required: true, message: "借用数量不能为空", trigger: "blur" }],
      type: "input",
      attrs: {
        placeholder: "请输入借用数量",
      },
    },
    {
      label: "借用说明",
      prop: "applyReason",
      rules: [{ required: true, message: "借用说明不能为空", trigger: "blur" }],
      type: "input",
      attrs: {
        placeholder: "请输入借用说明",
      },
    },

  ],
};

export default reactive(modalConfig);
