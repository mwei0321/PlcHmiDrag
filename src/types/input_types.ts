import type { WidgetSchema } from "./widget_types";

interface InputWidgetTypes extends WidgetSchema {
    placeholder: string; // 占位符
    disabled: boolean; // 是否禁用
}


export type { InputWidgetTypes };

