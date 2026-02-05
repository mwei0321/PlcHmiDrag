<template>
    <div class="component-pool">
        <div class="pool-header">
            <h3>组件库</h3>
            <p class="pool-description">拖拽组件到画布</p>
        </div>

        <div class="component-list">
            <div v-for="widget in widgetTemplates" :key="widget.type" class="component-item" :data-type="widget.type" draggable="true" @dragstart="handleDragStart($event, widget.type)">
                <div class="component-icon">
                    <span class="icon">{{ widget.icon }}</span>
                </div>
                <div class="component-info">
                    <div class="component-name">{{ widget.label }}</div>
                    <div class="component-desc">{{ widget.description }}</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { WidgetType } from '@/types/widget_types'
import { ref } from 'vue'

// 组件模板定义
interface WidgetTemplate {
    type: WidgetType
    label: string
    icon: string
    description: string
}

const widgetTemplates = ref<WidgetTemplate[]>([
    {
        type: WidgetType.INPUT,
        label: '输入框',
        icon: '📝',
        description: '文本输入字段'
    },
    {
        type: WidgetType.SELECT,
        label: '下拉框',
        icon: '📋',
        description: '下拉选择列表'
    },
    {
        type: WidgetType.BUTTON,
        label: '按钮',
        icon: '🔘',
        description: '可点击按钮'
    },
    {
        type: WidgetType.CONTAINER,
        label: '容器',
        icon: '📦',
        description: '可嵌套其他组件'
    }
])

// 拖拽开始处理
const handleDragStart = (event: DragEvent, widgetType: WidgetType) => {
    if (!event.dataTransfer) return

    // 设置拖拽数据
    event.dataTransfer.setData('application/json', JSON.stringify({
        type: 'create',
        widgetType: widgetType
    }))

    // 设置拖拽效果
    event.dataTransfer.effectAllowed = 'copy'

    // 可以添加拖拽时的视觉反馈
    // if (event.target instanceof HTMLElement) {
    //     event.target.classList.add('dragging')
    // }
}

// 拖拽结束处理
const handleDragEnd = (event: DragEvent) => {
    if (event.target instanceof HTMLElement) {
        event.target.classList.remove('dragging')
    }
}
</script>

<style scoped>
.component-pool {
    height: 100%;
    display: flex;
    flex-direction: column;
}

.pool-header {
    padding: 16px;
    border-bottom: 1px solid #e0e0e0;
}

.pool-description {
    margin-top: 4px;
    color: #666;
    font-size: 14px;
}

.component-list {
    flex: 1;
    overflow-y: auto;
    padding: 12px;
}

.component-item {
    display: flex;
    align-items: center;
    padding: 12px;
    margin-bottom: 8px;
    background-color: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 6px;
    cursor: move;
    transition: all 0.2s ease;
    user-select: none;
}

.component-item:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 8px rgba(59, 130, 246, 0.1);
    transform: translateY(-1px);
}

.component-item.dragging {
    opacity: 0.5;
    border-color: #3b82f6;
    background-color: rgba(59, 130, 246, 0.05);
}

.component-icon {
    margin-right: 12px;
    font-size: 20px;
}

.component-info {
    flex: 1;
}

.component-name {
    font-weight: 500;
    color: #333;
}

.component-desc {
    font-size: 12px;
    color: #666;
    margin-top: 2px;
}
</style>