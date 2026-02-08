<template>
    <div class="canvas-container">
        <div class="canvas-header">
            <h3>画布区域</h3>
            <div class="canvas-info">
                当前组件数: {{ widgetCount }}
            </div>
            <div class="canvas-toolbar">
                <el-button type="primary" @click="generateCode">生成</el-button>
            </div>
        </div>

        <div class="canvas-content" ref="canvasRef" @click.stop="clearId" @dragover="handleDragOver" @dragenter="handleDragEnter" @dragleave="handleDragLeave" @drop="handleDrop">
            <!-- 空状态提示 -->
            <div v-if="widgetCount === 0" class="empty-state">
                <div class="empty-icon">📄</div>
                <p class="empty-text">从左侧拖拽组件到此处</p>
            </div>

            <!-- 组件渲染区域，使用WidgetRenderer渲染真实组件 -->
            <div v-else class="widgets-container" id="widgets-container">
                <component v-for="widget in editorStore.widgets" :key="widget.id" :is="getComponent(widget.Base.type)" :widget="widget" 
                    :style="{
                        left: (widget.styles?.left || 0) + 'px',
                        top: (widget.styles?.top || 0) + 'px',
                    }"
                    @mousedown="(event: MouseEvent) => startWidgetDrag(widget, event)" @click.stop="selectWidget(widget.id)">
                </component>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { createVue } from '@/apis/code_create';
import ButtonWidget from '@/components/widgets/ButtonWidget.vue';
import ContainerWidget from '@/components/widgets/ContainerWidget.vue';
import InputWidget from '@/components/widgets/InputWidget.vue';
import SelectWidget from '@/components/widgets/SelectWidget.vue';
import { useEditorStore } from '@/stores/editor';
import type { CreateCodeReq } from "@/types/auto_code";
import type { WidgetSchema } from '@/types/widget_types';
import { WidgetType } from '@/types/widget_types';
import { parseStyleString, serializeStyles } from '@/utils/style';
import { computed, defineAsyncComponent, ref, type DefineComponent } from 'vue';

const selectedWidgetId = computed(() => editorStore.selectedWidgetId)
const editorStore = useEditorStore()
const canvasRef = ref<HTMLElement>()
const isDragOver = ref(false)
const widgetCount = computed(() => editorStore.widgetCount)

// 拖拽移动相关变量
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let originalLeft = 0;
let originalTop = 0;
let currentDragWidget: WidgetSchema | null = null;

// 组件映射对象 - 同步注册基础组件，异步加载复杂组件
const componentMap: Record<WidgetType, typeof InputWidget | typeof SelectWidget | typeof ButtonWidget | typeof ContainerWidget> = {
    [WidgetType.INPUT]: InputWidget,
    [WidgetType.SELECT]: SelectWidget,
    [WidgetType.BUTTON]: ButtonWidget,
    [WidgetType.CONTAINER]: ContainerWidget,
    // 将来可以扩展其他组件类型
}

// 获取组件的方法
const getComponent = (type: string) => {
    const widgetType = Object.values(WidgetType).find(t => t === type);
    if (widgetType && componentMap[widgetType as WidgetType]) {
        return componentMap[widgetType as WidgetType];
    }
    // 如果找不到对应的组件，则返回一个默认组件
    console.warn(`Component for type "${type}" not found`);
    return defineAsyncComponent(() =>
        Promise.resolve({
            template: `<div>未知组件类型: ${type}</div>`
        })
    );
}

// 拖拽事件处理
const handleDragOver = (event: DragEvent) => {
    event.preventDefault()
    event.dataTransfer!.dropEffect = 'copy'
}
const handleDragEnter = (event: DragEvent) => {
    event.preventDefault()
    isDragOver.value = true
}
const handleDragLeave = (event: DragEvent) => {
    // 防止从子元素触发dragleave
    if (!canvasRef.value?.contains(event.relatedTarget as Node)) {
        isDragOver.value = false
    }
}
// 处理组件放置到画布中
const handleDrop = (event: DragEvent) => {
    event.preventDefault()
    isDragOver.value = false
    try {
        // 解析拖拽数据
        const data = event.dataTransfer?.getData('application/json')
        if (!data) return

        const dragData = JSON.parse(data)
        console.log(dragData)

        // 只有创建操作才处理
        if (dragData.type === 'create' && dragData.widgetType) {
            // 调用store创建新组件，没有父容器所以不传parentId
            const newWidget = editorStore.createWidget(dragData.widgetType)

            // 设置组件初始位置
            if (canvasRef.value) {
                const rect = canvasRef.value.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                editorStore.updateWidget(newWidget.id, {
                    styles: {
                        ...newWidget.styles,
                        left: Math.round(x),
                        top: Math.round(y),
                    }
                });

                // 自动选中新创建的组件
                setTimeout(() => {
                    editorStore.selectWidget(newWidget.id);
                }, 0);
            }
        }
    } catch (error) {
        console.error('拖拽数据解析失败:', error)
    }
}

// 选择组件
const selectWidget = (id: string) => {
    editorStore.selectWidget(id)
}

const clearId = () => {
    editorStore.selectWidget(null)
}

// 处理组件拖拽移动开始
const startWidgetDrag = (widget: WidgetSchema, event: MouseEvent) => {
    if (!canvasRef.value) return;

    isDragging = true;
    currentDragWidget = widget;

    // 设置拖拽状态
    editorStore.setDragging(true);

    // 保存原始位置
    originalLeft = widget.styles?.left || 0;
    originalTop = widget.styles?.top || 0;

    // 获取鼠标相对于画布的坐标
    const canvasRect = canvasRef.value.getBoundingClientRect();
    // 计算鼠标相对于组件的偏移（在拖拽开始时）
    dragStartX = event.clientX - (canvasRect.left + originalLeft);
    dragStartY = event.clientY - (canvasRect.top + originalTop);

    // 添加全局事件监听器
    window.addEventListener('mousemove', handleWidgetDrag);
    window.addEventListener('mouseup', stopWidgetDrag);

    // 阻止默认行为
    event.preventDefault();
}

// 处理组件拖拽移动过程
const handleWidgetDrag = (event: MouseEvent) => {
    if (!isDragging || !currentDragWidget || !canvasRef.value) return;

    // 计算画布内坐标
    const canvasRect = canvasRef.value.getBoundingClientRect();
    const x = event.clientX - canvasRect.left;
    const y = event.clientY - canvasRect.top;

    // 计算新位置（减去鼠标相对于组件的偏移）
    const newLeft = x - dragStartX;
    const newTop = y - dragStartY;

    // 更新组件位置（仅更新对象，不更新store）
    currentDragWidget.styles!.left = Math.round(newLeft);
    currentDragWidget.styles!.top = Math.round(newTop);

    // 直接更新DOM样式，使用transform触发硬件加速
    const widgetElements = canvasRef.value.querySelectorAll(`[data-widget-id="${currentDragWidget.id}"]`);
    if (widgetElements.length > 0) {
        const widgetElement = widgetElements[0] as HTMLElement;
        // 添加拖拽样式类
        widgetElement.classList.add('dragging');
        // 使用transform替代left/top以获得更好的性能
        widgetElement.style.transform = `translate(${currentDragWidget.styles!.left}px, ${currentDragWidget.styles!.top}px)`;
        widgetElement.style.willChange = 'transform';
    }
}

// 停止组件拖拽移动
const stopWidgetDrag = () => {
    isDragging = false;
    currentDragWidget = null;

    // 设置拖拽状态
    editorStore.setDragging(false);

    // 移除全局事件监听器
    window.removeEventListener('mousemove', handleWidgetDrag);
    window.removeEventListener('mouseup', stopWidgetDrag);

    // 恢复元素样式
    if (canvasRef.value) {
        const selectedWidget = editorStore.selectedWidget;
        if (selectedWidget) {
            const widgetElements = canvasRef.value.querySelectorAll(`[data-widget-id="${selectedWidget.id}"]`);
            if (widgetElements.length > 0) {
                const widgetElement = widgetElements[0] as HTMLElement;
                widgetElement.style.transform = '';
                widgetElement.style.willChange = '';
            }
        }
    }

    // 拖拽结束后才更新store
    if (!editorStore.selectedWidgetId) return;
    const widget = editorStore.findWidgetById(editorStore.selectedWidgetId);
    if (!widget || !widget.styles) return;
    
    // 一次性更新组件位置
    editorStore.updateWidget(editorStore.selectedWidgetId, {
        styles: {
            ...widget.styles,
            left: widget.styles?.left || 0,
            top: widget.styles?.top || 0
        }
    });
}

// 更新组件样式
const updateComponentStyle = (widget: WidgetSchema) => {
    if (!widget.styles) {
        widget.styles = {};
    }
    
    editorStore.updateWidget(widget.id, { 
        styles: { ...widget.styles }
    });
}

// 生成代码
function generateCode() {
    if (editorStore.selectedWidgetId) {
        if (editorStore.widgets.length > 0) {
            let data: CreateCodeReq = {
                layouts: editorStore.widgets,  // 将找到的组件放入数组中
                fileName: 'Home'
            }
            createVue(data).then(() => {
                console.log('生成代码成功')
            })
        }
    }
}
</script>

<style scoped>
.canvas-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #f8f9fa;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    overflow: hidden;
}

.canvas-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: #ffffff;
    border-bottom: 1px solid #eaeaea;
    border-radius: 8px 8px 0 0;
    font-size: 14px;
}

.canvas-header h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
}

.canvas-info {
    color: #6b7280;
    font-size: 13px;
    padding: 2px 8px;
    background: #f3f4f6;
    border-radius: 4px;
}

.canvas-toolbar {
    display: flex;
    gap: 8px;
}

.canvas-content {
    position: relative;
    flex: 1;
    border: 2px dashed #dcdfe6;
    border-radius: 8px;
    background-color: #ffffff;
    transition: all 0.3s ease;
    min-height: 500px;
    overflow: hidden;
}

.canvas-content.drag-over {
    border-color: #3b82f6;
    border-style: solid;
    background-color: rgba(59, 130, 246, 0.05);
}

.canvas-content input {
    width: 120px;
}

.widgets-container {
    position: relative;
    width: 100%;
    height: 100%;
}

/* 为每个组件添加可拖拽样式 */
.widgets-container > * {
    cursor: move;
    position: absolute;
    transition: none; /* 拖拽时禁用过渡效果 */
}

/* 拖拽中样式优化 */
.widgets-container > *.dragging,
.widgets-container > *:active {
    will-change: transform;
    z-index: 1000; /* 确保拖拽组件在顶层 */
}

/* 空状态样式 */
.empty-state {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    color: #9ca3af;
    pointer-events: none;
}

.empty-icon {
    font-size: 48px;
    margin-bottom: 8px;
}

.empty-text {
    margin: 0;
    font-size: 14px;
}
</style>