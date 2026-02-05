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
                <component v-for="widget in editorStore.widgets" :key="widget.id" :is="getComponent(widget.type)" :widget="widget" @click.stop="selectWidget(widget.id)"></component>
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
import { WidgetType } from '@/types/widget_types';
import { defineAsyncComponent, ref } from 'vue';

const selectedWidgetId = computed(() => editorStore.selectedWidgetId)
const editorStore = useEditorStore()
const canvasRef = ref<HTMLElement>()
const isDragOver = ref(false)
const widgetCount = computed(() => editorStore.widgetCount)

// 组件映射对象 - 同步注册基础组件，异步加载复杂组件
const componentMap: Record<string, any> = {
    [WidgetType.INPUT]: InputWidget,
    [WidgetType.SELECT]: SelectWidget,
    [WidgetType.BUTTON]: ButtonWidget,
    [WidgetType.CONTAINER]: ContainerWidget,
    // 将来可以扩展其他组件类型
}

// 获取组件的方法
const getComponent = (type: string) => {
    if (componentMap[type]) {
        return componentMap[type];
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
    console.log(event)
    try {
        // 解析拖拽数据
        const data = event.dataTransfer?.getData('application/json')
        if (!data) return

        const dragData = JSON.parse(data)
        console.log(dragData)

        // 只有创建操作才处理
        if (dragData.type === 'create' && dragData.widgetType) {
            // 调用store创建新组件，没有父容器所以不传parentId
            editorStore.createWidget(dragData.widgetType)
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
    console.log('ssssss')
    editorStore.selectWidget(null)
}

function generateCode() {
    if (editorStore.selectedWidgetId) {
        let data: CreateCodeReq = {
            layouts: editorStore.widgets,
            fileName: 'Home'
        }
        console.log(data)
        createVue(data).then(() => {
            console.log('生成代码成功')
        })
    }

}

</script>
<style scoped>
.canvas-content {
    position: relative;
    flex: 1;
    border: 2px dashed #dcdfe6;
    border-radius: 8px;
    background-color: #ffffff;
    padding: 24px;
    transition: all 0.3s ease;
    min-height: 500px;
}

.canvas-content.drag-over {
    border-color: #3b82f6;
    border-style: solid;
    background-color: rgba(59, 130, 246, 0.05);
}

.canvas-content input {
    width: 120px;
}
</style>