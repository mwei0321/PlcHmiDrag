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
                    <input type="text" v-model="currentWidgetTitle" class="property-input w80" />
                </div>
                <div class="property-item">
                    <label>组件值:</label>
                    <input type="text" v-model="currentWidgetValue" class="property-input w80" />
                </div>
            </div>
            <h3>通信配置</h3>
            <div class="property-row">
                <div class="property-item">
                    <label>操作类型:</label>
                    <el-select v-model="currentWidgetTag" class="w80">
                        <el-option label="数据" value="m"></el-option>
                        <el-option label="线圈" value="c"></el-option>
                    </el-select>
                </div>
                <div class="property-item">
                    <label>通信地址:</label>
                    <input type="number" v-model.number="currentWidgetAddr" class="property-input w80" style="height: 20px;" />
                </div>
                <div class="property-item">
                    <label>数据类型:</label>
                    <el-select v-model="currentWidgetDataType" class="w100">
                        <el-option v-for="item in dataType" :value="item">{{ item }}</el-option>
                    </el-select>
                </div>
            </div>
            <div>
                <h3>选择配置</h3>
                <div v-if="currentWidgetType === 'ButtonWidget'" class="button-function-config">
                    <div class="property-row">
                        <div class="property-select">
                            <label>功能选择:</label>
                            <el-select v-model="buttonFunction" class="w100">
                                <el-option label="跳转" value="jump"></el-option>
                                <el-option label="开关" value="toggle"></el-option>
                                <el-option label="提交" value="submit"></el-option>
                                <el-option label="其他" value="other"></el-option>
                            </el-select>
                        </div>
                    </div>
                    <!-- 根据功能选择显示不同的配置 -->
                    <div v-if="buttonFunction === 'jump'" class="function-config">
                        <div class="property-row">
                            <div class="property-item">
                                <label>跳转页面:</label>
                                <input type="text" v-model="jumpPage" class="property-input" placeholder="请输入页面路径" />
                            </div>
                        </div>
                    </div>
                    <div v-if="buttonFunction === 'toggle'" class="function-config">
                        <div class="property-row">
                            <div class="property-item">
                                <label>关联变量:</label>
                                <input type="text" v-model="toggleVariable" class="property-input w80" placeholder="请输入变量名" />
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
import type { WidgetSchema } from '@/types/widget_types';
import { WidgetType } from '@/types/widget_types';
import { computed, nextTick, onUnmounted, ref, watch } from 'vue';

const editorStore = useEditorStore()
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
})
const dataType = [
    'int',
    'word',
    'float',
    'dint',
    'dword',
]

// Select选项
const selectOptions = ref<Array<{ label: string; value: string }>>([]);

// 按钮功能选择相关
const buttonFunction = ref('jump');
const jumpPage = ref('');
const toggleVariable = ref('');

// 防抖定时器
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

// 从组件更新样式
const updateStylesFromWidget = (widget: WidgetSchema) => {
    // 更新样式对象，优先使用组件的位置属性
    if (widget.styles) {
        styles.value.left = widget.styles.left || 0;
        styles.value.top = widget.styles.top || 0;
        styles.value.width = widget.styles.width || 100;
        styles.value.height = widget.styles.height || 30;
        styles.value.zIndex = widget.styles.zIndex || 1;
        styles.value.color = widget.styles.color || '#333';
        styles.value.backgroundColor = widget.styles.backgroundColor || '#fff';
        styles.value.border = widget.styles.border || '1px solid #ccc';
        styles.value.borderRadius = widget.styles.borderRadius || '4px';
        styles.value.fontSize = widget.styles.fontSize || 14;
        styles.value.textAlign = widget.styles.textAlign || 'center';
        styles.value.padding = widget.styles.padding || '5px 10px';
        styles.value.margin = widget.styles.margin || '5px';
    }
};

// 防抖更新按钮功能的函数
const debouncedUpdateButtonAction = () => {
    if (editorStore.isDragging) {
        // 如果正在拖拽，不执行任何更新
        return;
    }

    if (debounceTimer) {
        clearTimeout(debounceTimer);
    }

    debounceTimer = setTimeout(() => {
        updateButtonAction();
    }, 300); // 300ms 防抖延迟
};

// 清理定时器
onUnmounted(() => {
    if (debounceTimer) {
        clearTimeout(debounceTimer);
    }
});

// 使用计算属性获取当前选中的组件
const currentWidget = computed(() => {
    if (!editorStore.selectedWidgetId) return null
    return editorStore.findWidgetById(editorStore.selectedWidgetId);
})

// 新增计算属性用于处理嵌套对象的双向绑定
const currentWidgetTitle = computed({
    get() {
        return currentWidget.value?.Base?.title || ''
    },
    set(value) {
        if (currentWidget.value && currentWidget.value.Base) {
            currentWidget.value.Base.title = value
            // 更新到store
            editorStore.updateWidget(editorStore.selectedWidgetId!, { Base: currentWidget.value.Base })
        }
    }
})

const currentWidgetValue = computed({
    get() {
        return currentWidget.value?.Base?.value || ''
    },
    set(value) {
        if (currentWidget.value && currentWidget.value.Base) {
            currentWidget.value.Base.value = value
            // 更新到store
            editorStore.updateWidget(editorStore.selectedWidgetId!, { Base: currentWidget.value.Base })
        }
    }
})

const currentWidgetTag = computed({
    get() {
        return currentWidget.value?.plcAddr?.tag || ''
    },
    set(value) {
        if (currentWidget.value && currentWidget.value.plcAddr) {
            currentWidget.value.plcAddr.tag = value
            // 更新到store
            editorStore.updateWidget(editorStore.selectedWidgetId!, { plcAddr: currentWidget.value.plcAddr })
        }
    }
})

const currentWidgetAddr = computed({
    get() {
        return currentWidget.value?.plcAddr?.addr || 0
    },
    set(value) {
        if (currentWidget.value && currentWidget.value.plcAddr) {
            currentWidget.value.plcAddr.addr = value.toString()
            // 更新到store
            editorStore.updateWidget(editorStore.selectedWidgetId!, { plcAddr: currentWidget.value.plcAddr })
        }
    }
})

const currentWidgetDataType = computed({
    get() {
        return currentWidget.value?.plcAddr?.dataType || ''
    },
    set(value) {
        if (currentWidget.value && currentWidget.value.plcAddr) {
            currentWidget.value.plcAddr.dataType = value
            // 更新到store
            editorStore.updateWidget(editorStore.selectedWidgetId!, { plcAddr: currentWidget.value.plcAddr })
        }
    }
})

const currentWidgetType = computed(() => {
    return currentWidget.value?.Base?.type || ''
})

// 重置所有值的函数
const resetAllValues = () => {
    // 重置样式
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

    // 重置选择框选项
    selectOptions.value = [];

    // 重置按钮功能
    buttonFunction.value = 'jump';
    jumpPage.value = '';
    toggleVariable.value = '';
};

// 监听当前组件的变化
watch(
    () => currentWidget.value,
    (newVal) => {
        // 每次切换组件时，更新样式值以匹配当前选中组件的样式
        if (newVal) {
            // 更新样式对象，使用当前组件的样式值
            if (newVal.styles) {
                styles.value.left = newVal.styles.left ?? 0;
                styles.value.top = newVal.styles.top ?? 0;
                styles.value.width = newVal.styles.width ?? 100;
                styles.value.height = newVal.styles.height ?? 30;
                styles.value.zIndex = newVal.styles.zIndex ?? 1;
                styles.value.color = newVal.styles.color ?? '#333';
                styles.value.backgroundColor = newVal.styles.backgroundColor ?? '#fff';
                styles.value.border = newVal.styles.border ?? '1px solid #ccc';
                styles.value.borderRadius = newVal.styles.borderRadius ?? '4px';
                styles.value.fontSize = newVal.styles.fontSize ?? 14;
                styles.value.textAlign = newVal.styles.textAlign ?? 'center';
                styles.value.padding = newVal.styles.padding ?? '5px 10px';
                styles.value.margin = newVal.styles.margin ?? '5px';
            }

            if (newVal && newVal.Base.type === WidgetType.SELECT) {
                // 如果组件有预设的customProps中的options，则使用它们，否则使用默认选项
                if (newVal.customProps && newVal.customProps.options) {
                    selectOptions.value = [...(newVal.customProps.options as Array<{ label: string, value: string }>)] as any;
                } else {
                    // 默认选项
                    selectOptions.value = [{ label: '选项1', value: '1' }];
                }
            } else {
                // 如果不是Select组件，清空选项
                selectOptions.value = [];
            }

            // 如果是按钮组件，加载按钮功能配置
            if (newVal && newVal.Base.type === WidgetType.BUTTON) {
                if (newVal.customProps && newVal.customProps.buttonAction) {
                    buttonFunction.value = (newVal.customProps.buttonAction as any)?.function || 'jump';
                    jumpPage.value = (newVal.customProps.buttonAction as any)?.jumpPage || '';
                    toggleVariable.value = (newVal.customProps.buttonAction as any)?.toggleVariable || '';
                } else {
                    // 默认设置
                    buttonFunction.value = 'jump';
                    jumpPage.value = '';
                    toggleVariable.value = '';
                }
            }
        } else {
            // 如果没有选中组件，重置所有值
            resetAllValues();
        }
    },
    { immediate: true }
);

// 监听按钮功能选择的变化
watch(
    () => buttonFunction.value,
    () => {
        // 使用防抖来减少更新频率
        debouncedUpdateButtonAction();
    }
);

// 监听跳转页面的变化
watch(
    () => jumpPage.value,
    () => {
        debouncedUpdateButtonAction();
    }
);

// 监听开关变量的变化
watch(
    () => toggleVariable.value,
    () => {
        debouncedUpdateButtonAction();
    }
);

// 监听当前组件的位置变化，确保PropertyPanel中的坐标始终是最新的
watch(
    () => currentWidget.value?.styles?.left,
    () => {
        if (currentWidget.value && editorStore.selectedWidgetId) {
            updateStylesFromWidget(currentWidget.value);
        }
    }
);
watch(
    () => currentWidget.value?.styles?.top,
    () => {
        if (currentWidget.value && editorStore.selectedWidgetId) {
            updateStylesFromWidget(currentWidget.value);
        }
    }
);

// 监听editorStore的拖拽状态变化
watch(
    () => editorStore.isDragging,
    (dragging) => {
        if (!dragging) {
            // 拖拽结束后，如果有待处理的更新，立即执行
            if (debounceTimer) {
                clearTimeout(debounceTimer);
                updateButtonAction(); // 立即更新
            }
        }
    }
);

// 更新样式
const updateStyle = () => {
    // 确保只有在当前组件仍然是选中组件时才更新
    if (editorStore.selectedWidgetId && currentWidget.value && currentWidget.value.id === editorStore.selectedWidgetId) {
        // 更新当前组件的样式
        const updatedStyles = {
            ...currentWidget.value.styles,
            ...styles.value
        };

        editorStore.updateWidget(editorStore.selectedWidgetId, {
            styles: updatedStyles
        });
    }
};

// 添加选项
const addOption = () => {
    const newIndex = selectOptions.value.length + 1;
    selectOptions.value.push({
        label: `选项${newIndex}`,
        value: `${newIndex}`
    });

    // 更新到组件
    updateSelectOptions();
};

// 删除选项
const removeOption = (index: number) => {
    if (index === 0) {
        // 不允许删除第一个选项
        return;
    }
    if (selectOptions.value.length <= 1) {
        // 至少保留一个选项
        return;
    }
    selectOptions.value.splice(index, 1);

    // 更新到组件
    updateSelectOptions();
};

// 更新选项标签
const updateOptionLabel = (index: number, event: Event) => {
    const target = event.target as HTMLInputElement;
    if (selectOptions.value[index]) {
        selectOptions.value[index].label = target.value;
    }

    // 更新到组件
    updateSelectOptions();
};

// 更新选项值
const updateOptionValue = (index: number, event: Event) => {
    const target = event.target as HTMLInputElement;
    if (selectOptions.value[index]) {
        selectOptions.value[index].value = target.value;
    }

    // 更新到组件
    updateSelectOptions();
};

// 更新Select组件的选项
const updateSelectOptions = async () => {
    if (editorStore.selectedWidgetId && currentWidget.value?.Base.type === WidgetType.SELECT) {
        await nextTick(); // 等待DOM更新完成

        // 更新组件的customProps
        editorStore.updateWidget(editorStore.selectedWidgetId, {
            customProps: {
                options: [...selectOptions.value]
            }
        });
    }
};

// 更新按钮功能配置
const updateButtonAction = async () => {
    if (editorStore.selectedWidgetId && currentWidget.value?.Base.type === WidgetType.BUTTON) {
        await nextTick(); // 等待DOM更新完成

        // 更新组件的customProps
        editorStore.updateWidget(editorStore.selectedWidgetId, {
            customProps: {
                buttonAction: {
                    function: buttonFunction.value,
                    jumpPage: jumpPage.value,
                    toggleVariable: toggleVariable.value
                }
            }
        });
    }
};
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