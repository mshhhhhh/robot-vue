import ResourceAPI from "@/api/equipment";
import type { ISearchConfig } from "@/components/CURD/types";

const searchConfig: ISearchConfig = {
  pageName: "sys:user",
  formItems: [
    {
      type: "select",
      label: "设备列表",
      prop: "resourceId",
      attrs: {
        placeholder: "请输入设备名称",
        clearable: true,
        style: {
          width: "200px",
        },
      },
      options: [],
      async initFn(colItem) {
        colItem.options = await ResourceAPI.getSelect()
      },
    },

    {
      type: "select",
      label: "借用状态",
      prop: "status",
      attrs: {
        placeholder: "全部",
        clearable: true,
        style: {
          width: "100px",
        },
      },
      options: [
        { label: "未归还", value: 0 },
        { label: "已归还", value: 1 },
        { label: "无需归还", value: 2 },
      ],
    },
    {
      type: "date-picker",
      label: "借用时间",
      prop: "times",
      attrs: {
        type: "daterange",
        "range-separator": "~",
        "start-placeholder": "开始时间",
        "end-placeholder": "截止时间",
        "value-format": "YYYY-MM-DD",
        style: {
          width: "240px",
        },
      },
    },
  ],
  fixed: true,
};

export default searchConfig;
