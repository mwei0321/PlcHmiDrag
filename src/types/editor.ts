import type { WidgetSchema } from './widget_types'
import { WidgetType } from './widget_types'

// 拖拽数据类型
export interface DragData {
    type: 'create' | 'move'   // 创建新组件还是移动现有组件
    widgetType: WidgetType    // 组件类型
    widgetId?: string         // 移动时需要的组件ID
}

// 编辑器状态
export interface EditorState {
    widgets: WidgetSchema[]
    selectedWidgetId: string | null
    canvasScale: number
}