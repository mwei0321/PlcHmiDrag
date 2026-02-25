<template>
    <div class="property-panel">
        <div class="panel-header">
            <h3>属性配置</h3>
            <div v-if="!currentWidget" class="panel-description">
                点击画布中的组件进行配置
            </div>
        </div>

        <!-- 无选中组件时的提示 -->
        <div v-if="!currentWidget" class="empty-panel">
            <div class="empty-icon">🔧</div>
            <p class="empty-text">请先选择组件</p>
        </div>

        <!-- 选中组件时显示属性配置 -->
        <div v-else class="panel-body">
            <div class="property-row">
                <div class="property-item">
                    <label>组件名称:</label>
                    <input type="text" v-model="currentWidget.base.title" class="property-input w80" />
                </div>
                <div class="property-item">
                    <label>组件值:</label>
                    <input type="text" v-model="currentWidget.base.value" class="property-input w80" />
                </div>
            </div>
            <h3>绑定变量</h3>
            <div class="property-row">
                <div class="property-item">
                    <label>关联变量:</label>
                    <el-select v-model="currentWidget.base.buildVar" class="w200">
                        <el-option v-for="item in varsList" :key="item.id" :label="item.name" :value="item.name"></el-option>
                    </el-select>
                </div>
            </div>
            <div>
                <h3>选择配置</h3>
                <div v-if="currentWidgetType === 'ButtonWidget'" class="button-function-config">
                    <div class="property-row">
                        <div class="property-select">
                            <label>功能选择:</label>
                            <el-select v-model="currentWidget.customProps.button.funType" class="w100">
                                <el-option label="跳转" value="jump"></el-option>
                                <el-option label="开关" value="toggle"></el-option>
                            </el-select>
                        </div>
                    </div>
                    <!-- 根据功能选择显示不同的配置 -->
                    <div v-if="currentWidget.customProps.button.funType === 'jump'" class="function-config">

                        <div class="property-row">
                            <div class="property-item">
                                <label>跳转页面:</label>
                                <input type="text" v-model="currentWidget.customProps.button.value" class="property-input" placeholder="请输入页面路径" />
                            </div>
                        </div>
                    </div>
                    <div v-if="currentWidget.customProps.button.funType === 'toggle'" class="function-config">
                        <div class="property-row">
                            <div class="property-item">
                                <label>关联变量:</label>
                                <input type="text" v-model="currentWidget.customProps.button.value" class="property-input w80" placeholder="请输入变量名" />
                            </div>
                        </div>
                    </div>
                </div>
                <div v-else-if="currentWidgetType === 'SelectWidget'" class="select-options-config">
                    <div class="property-row option-header">
                        <div class="property-select w100">
                            <label>标签:</label>
                        </div>
                        <div class="property-select">
                            <label>值:</label>
                        </div>
                    </div>
                    <div v-for="(option, index) in selectOptions" :key="index" class="option-row">
                        <div class="property-select">
                            <input type="text" :value="option.label" @input="updateOptionLabel(index, $event)" class="property-input w80" placeholder="选项标签" />
                        </div>
                        <div class="property-select">
                            <input type="text" :value="option.value" @input="updateOptionValue(index, $event)" class="property-input w80" placeholder="选项值" />
                        </div>
                        <div class="option-actions">
                            <button @click="removeOption(index)" class="btn-remove" :disabled="index === 0" :class="{ 'btn-disabled': index === 0 }">
                                -
                            </button>
                        </div>
                    </div>
                    <div class="add-option-btn">
                        <button @click="addOption" class="btn-add">+ 添加选项</button>
                    </div>
                </div>
            </div>

            <h3>样式配置</h3>
            <div class="property-row">
                <div class="property-item">
                    <label>X坐标:</label>
                    <input type="number" @blur="updateStyle" v-model.number="styles.left" class="property-input w80" />
                </div>
                <div class="property-item">
                    <label>Y坐标:</label>
                    <input type="number" @blur="updateStyle" v-model.number="styles.top" class="property-input w80" />
                </div>
            </div>
            <div class="property-row">
                <div class="property-item">
                    <label>宽度:</label>
                    <input type="number" @blur="updateStyle" v-model.number="styles.width" class="property-input w80" />
                </div>
                <div class="property-item">
                    <label>高度:</label>
                    <input type="number" @blur="updateStyle" v-model.number="styles.height" class="property-input w80" />
                </div>
            </div>
            <div class="property-row">
                <div class="property-item">
                    <label>背景颜色:</label>
                    <input type="color" @blur="updateStyle" v-model="styles.backgroundColor" class="property-color w80" />
                </div>
                <div class="property-item">
                    <label>文字颜色:</label>
                    <input type="color" @blur="updateStyle" v-model="styles.color" class="property-color w80" />
                </div>
            </div>
            <div class="property-row">
                <div class="property-item">
                    <label>字体大小:</label>
                    <input type="number" @blur="updateStyle" v-model="styles.fontSize" class="property-input w80" />
                </div>
                <div class="property-item">
                    <label>层级:</label>
                    <input type="number" @blur="updateStyle" v-model="styles.zIndex" class="property-input w80" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useEditorStore } from '@/stores/editor';
import { useVarsStore } from '@/stores/vars';
import type { WidgetSchema } from '@/types/widget_types';
import { WidgetType } from '@/types/widget_types';
import { set } from 'lodash-es';
import { computed, nextTick, onUnmounted, ref, watch } from 'vue';

const editorStore = useEditorStore();
const varsStore = useVarsStore();

// 样式本地状态（用于双向绑定，通过 blur 提交）
const styles = ref({
    top: 0,
    left: 0,
    width: 100,
    height: 30,
    zIndex: 1,
    color: '#333',
    backgroundColor: '#fff',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: 14,
    textAlign: 'center',
    padding: '5px 10px',
    margin: '5px'
});

// Select选项
const selectOptions = ref<Array<{ label: string; value: string }>>([]);

// 防抖定时器
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

// 当前选中的组件（计算属性）
const currentWidget = computed(() => {
    if (!editorStore.selectedWidgetId) return null;
    return editorStore.findWidgetById(editorStore.selectedWidgetId);
});

const varsList = computed(() => varsStore.getAllVars);

// ---------- 通用属性绑定工厂 ----------
// 简单的路径取值函数（支持 a.b.c）
function getNested(obj: any, path: string): any {
    return path.split('.').reduce((o, key) => (o && o[key] !== undefined ? o[key] : undefined), obj);
}

// 构建更新对象（用于 updateWidget，假设 store 会深度合并）
function buildUpdateObj(path: string, value: any): Record<string, any> {
    const result = {};
    set(result, path, value);
    return result;
}

// 创建一个可双向绑定的计算属性，绑定到当前组件的指定路径
function useWidgetProp<T = any>(path: string, defaultValue?: T) {
    return computed<T>({
        get: () => {
            const widget = currentWidget.value;
            if (!widget) return defaultValue as T;
            const value = getNested(widget, path);
            return value !== undefined ? value : defaultValue;
        },
        set: (newVal) => {
            const widget = currentWidget.value;
            if (!widget || !editorStore.selectedWidgetId) return;
            editorStore.updateWidget(editorStore.selectedWidgetId, buildUpdateObj(path, newVal));
        }
    });
}

// 组件类型（只读）
const currentWidgetType = computed(() => currentWidget.value?.base?.type || '');

// ---------- 样式更新 ----------
const updateStylesFromWidget = (widget: WidgetSchema) => {
    if (widget.styles) {
        styles.value.left = widget.styles.left ?? 0;
        styles.value.top = widget.styles.top ?? 0;
        styles.value.width = widget.styles.width ?? 100;
        styles.value.height = widget.styles.height ?? 30;
        styles.value.zIndex = widget.styles.zIndex ?? 1;
        styles.value.color = widget.styles.color ?? '#333';
        styles.value.backgroundColor = widget.styles.backgroundColor ?? '#fff';
        styles.value.border = widget.styles.border ?? '1px solid #ccc';
        styles.value.borderRadius = widget.styles.borderRadius ?? '4px';
        styles.value.fontSize = widget.styles.fontSize ?? 14;
        styles.value.textAlign = widget.styles.textAlign ?? 'center';
        styles.value.padding = widget.styles.padding ?? '5px 10px';
        styles.value.margin = widget.styles.margin ?? '5px';
    }
};

const resetAllValues = () => {
    styles.value = {
        top: 0,
        left: 0,
        width: 100,
        height: 30,
        zIndex: 1,
        color: '#333',
        backgroundColor: '#fff',
        border: '1px solid #ccc',
        borderRadius: '4px',
        fontSize: 14,
        textAlign: 'center',
        padding: '5px 10px',
        margin: '5px'
    };
    selectOptions.value = [];
};

const updateStyle = () => {
    if (editorStore.selectedWidgetId && currentWidget.value && currentWidget.value.id === editorStore.selectedWidgetId) {
        editorStore.updateWidget(editorStore.selectedWidgetId, { styles: styles.value });
    }
};

// ---------- Select 选项操作 ----------
const addOption = () => {
    const newIndex = selectOptions.value.length + 1;
    selectOptions.value.push({ label: `选项${newIndex}`, value: `${newIndex}` });
    updateSelectOptions();
};

const removeOption = (index: number) => {
    if (index === 0 || selectOptions.value.length <= 1) return;
    selectOptions.value.splice(index, 1);
    updateSelectOptions();
};

const updateOptionLabel = (index: number, event: Event) => {
    const target = event.target as HTMLInputElement;
    if (selectOptions.value[index]) {
        selectOptions.value[index].label = target.value;
        updateSelectOptions();
    }
};

const updateOptionValue = (index: number, event: Event) => {
    const target = event.target as HTMLInputElement;
    if (selectOptions.value[index]) {
        selectOptions.value[index].value = target.value;
        updateSelectOptions();
    }
};

const updateSelectOptions = async () => {
    if (editorStore.selectedWidgetId && currentWidget.value?.base.type === WidgetType.SELECT) {
        await nextTick();

        select: [...selectOptions.value]
        // 修复：合并更新 customProps，避免覆盖其他属性
        editorStore.updateWidget(editorStore.selectedWidgetId, {
            customProps: {
                ...currentWidget.value.customProps,
            }
        });
    }
};

onUnmounted(() => {
    if (debounceTimer) clearTimeout(debounceTimer);
});

// ---------- 监听组件切换 ----------
watch(
    () => currentWidget.value,
    (newVal) => {
        if (newVal) {
            updateStylesFromWidget(newVal);

            if (newVal.base.type === WidgetType.SELECT) {
                selectOptions.value = newVal.customProps.select.options
                    ? [...(newVal.customProps.select.options as any)]
                    : [{ label: '选项1', value: '1' }];
            } else {
                selectOptions.value = [];
            }

            // 删除未使用的 buttonAction 变量
        } else {
            resetAllValues();
        }
    },
    { immediate: true }
);

// 监听样式变化（当组件位置被外部修改时，同步更新 styles）
watch(
    [() => currentWidget.value?.styles?.left, () => currentWidget.value?.styles?.top],
    () => {
        if (currentWidget.value && editorStore.selectedWidgetId) {
            updateStylesFromWidget(currentWidget.value);
        }
    },
    { deep: true }
);

// 拖拽结束立即更新
watch(
    () => editorStore.isDragging,
    (dragging) => {
        if (!dragging && debounceTimer) {
            clearTimeout(debounceTimer);
        }
    }
);
</script>

<style scoped>
.property-panel {
    padding: 10px;
    border-left: 1px solid #eee;
    background: white;
    height: 100vh;
    overflow-y: auto;
}

.panel-header h3 {
    margin: 0 0 8px 0;
    font-weight: 600;
}

.panel-description {
    color: #999;
    font-size: 12px;
}

.empty-panel {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: #999;
}

.panel-body input {
    width: 120px;
}

.empty-icon {
    font-size: 48px;
    margin-bottom: 12px;
}

.empty-text {
    font-size: 14px;
}

.property-item {
    margin-bottom: 12px;
}

.property-row {
    display: flex;
    gap: 12px;
}

.property-select {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.select-options-config {
    padding: 10px 0;
}

.option-header {
    display: flex;
    gap: 8px;
    margin-bottom: 4px;
    font-weight: bold;
}

.option-header .property-select label {
    display: block;
    font-size: 12px;
    color: #666;
}

.option-row {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
    align-items: end;
}

.option-actions {
    margin-bottom: 4px;
}

.btn-remove {
    background: #ff4d4f;
    color: white;
    border: none;
    border-radius: 4px;
    width: 30px;
    height: 30px;
    cursor: pointer;
    font-size: 16px;
}

.btn-remove:hover:not(:disabled) {
    background: #f5222d;
}

.btn-remove:disabled {
    background: #cccccc;
    cursor: not-allowed;
}

.btn-disabled {
    opacity: 0.5;
}

.btn-add {
    background: #1890ff;
    color: white;
    border: none;
    border-radius: 4px;
    padding: 6px 12px;
    cursor: pointer;
}

.btn-add:hover {
    background: #40a9ff;
}

.add-option-btn {
    text-align: center;
}

.property-item label {
    display: block;
    margin-bottom: 4px;
    font-size: 13px;
    color: #555;
}

.property-input {
    width: 100%;
    padding: 6px 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 13px;
}

.property-color {
    width: 100%;
    height: 32px;
    border: 1px solid #ddd;
    border-radius: 4px;
    cursor: pointer;
}

.property-tip {
    color: #999;
    font-size: 12px;
}
</style>