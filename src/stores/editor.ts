import type { CustomProps, WidgetBase, WidgetSchema } from '@/types/widget_types';
import { WidgetType } from '@/types/widget_types';
import { generateId } from '@/utils/id_generate';
import { defineStore } from 'pinia';

// 辅助函数：将样式对象转换为WidgetStyles
function serializeStylesToObject(styles: Record<string, string>) {
    const result: any = {};
    for (const [key, value] of Object.entries(styles)) {
        // 尝试将字符串值转换为数字（如果是数字的话）
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
            result[key] = numValue;
        } else {
            result[key] = value;
        }
    }
    return result;
}

const styles = {
    top: 0,
    left: 0,
    width: 100,
    height: 40,
    zIndex: 1,
    color: '#000000',
    backgroundColor: '#ffffff',
    fontSize: 14,
    border: 'none',
    borderRadius: '5px',
    textAlign: 'left',
    padding: '0px',
}

export const useEditorStore = defineStore('editor', {
    state: () => ({
        widgets: [] as WidgetSchema[],
        selectedWidgetId: null as string | null,
        canvasScale: 1,
        isDragging: false  // 添加拖拽状态
    }),

    actions: {
        // 设置拖拽状态
        setDragging(dragging: boolean) {
            this.isDragging = dragging;
        },

        // 创建新组件
        createWidget(type: WidgetType): WidgetSchema {
            let customProps: CustomProps = {
                button: {
                    funType: "jump",
                    value: "",
                },
                select: {
                    options: []
                }
            }
            let base: WidgetBase = {
                title: "", // 组件标题
                type: type, // 组件类型
                widget: "", // 组件名称
                buildVar: "", // 绑定变量名
            }
            if (type == WidgetType.BUTTON) {
                styles.backgroundColor = "#4CAF50"
                styles.border = "solid 1px #a5a5a5"
                styles.color = "#ffffff";
                customProps.button = {
                    funType: "jump",
                    value: "",
                }
            } else {
                styles.backgroundColor = "#f2f2f2";
                styles.border = "solid 1px #a5a5a5"
                styles.color = "#000000";
            }
            const widget: WidgetSchema = {
                id: generateId(type.toLowerCase()),
                base,
                customProps,
                styles: styles,
            }
            this.widgets.push(widget)

            return widget
        },

        // 删除组件
        deleteWidget(id: string) {
            // 从widgets数组中移除指定id的组件
            const index = this.widgets.findIndex(w => w.id === id);
            if (index !== -1) {
                this.widgets.splice(index, 1);

                // 如果删除的是当前选中的组件，则清除选中状态
                if (this.selectedWidgetId === id) {
                    this.selectedWidgetId = null;
                }
            }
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
        // 更新样式并序列化为字符串
        updateStyle(styles: Record<string, string>) {
            if (this.selectedWidgetId) {
                const widget = this.findWidgetById(this.selectedWidgetId);
                if (widget) {
                    this.updateWidget(this.selectedWidgetId, { styles: { ...widget.styles, ...serializeStylesToObject(styles) } })
                }
            }
        }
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