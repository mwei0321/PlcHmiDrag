import type { WidgetSchema } from '@/types/widget_types';
import { WidgetType } from '@/types/widget_types';
import { generateId } from '@/utils/id_generate';
import { defineStore } from 'pinia';

export const useEditorStore = defineStore('editor', {
    state: () => ({
        widgets: [] as WidgetSchema[],
        selectedWidgetId: null as string | null,
        canvasScale: 1
    }),

    actions: {
        // 创建新组件
        createWidget(type: WidgetType): WidgetSchema {
            const widget: WidgetSchema = {
                id: generateId('widget'),
                type,
                widget: type as WidgetType,
                title: "",
                style: "",
            }
            this.widgets.push(widget)

            return widget
        },
        // 选择组件
        selectWidget(id: string | null) {
            this.selectedWidgetId = id
        },
        // 查找组件通过ID
        findWidgetById(id: string): WidgetSchema | undefined {
            // 在顶层widgets中查找
            let widget = this.widgets.find(w => w.id === id);
            if (widget) return widget;

            return undefined;
        },
        // 更新组件属性
        updateWidget(id: string, updates: Partial<WidgetSchema>) {
            const widget = this.findWidgetById(id);
            if (widget) {
                Object.assign(widget, updates)
            }
        },

    },

    getters: {
        // 获取当前选中的组件
        selectedWidget: (state) => {
            return state.widgets.find(w => w.id === state.selectedWidgetId)
        },
        // 获取当前组件数量
        widgetCount: (state) => {
            return state.widgets.length
        }
    }
})