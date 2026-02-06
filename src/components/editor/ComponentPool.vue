<template>
    <div class="component-pool">
        <div class="pool-header">
            <h3>组件库</h3>
            <p class="pool-description">拖拽组件到画布</p>
        </div>

        <div class="component-grid">
            <div 
                v-for="widget in widgetTemplates" 
                :key="widget.type" 
                class="component-card" 
                :data-type="widget.type" 
                draggable="true" 
                @dragstart="handleDragStart($event, widget.type)"
            >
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

.component-grid {
    flex: 1;
    overflow-y: auto;
    padding: 12px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

.component-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center; /* 内容居中 */
    padding: 8px 6px; /* 进一步减小内边距 */
    background-color: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 4px; /* 稍微减小圆角 */
    cursor: move;
    transition: all 0.2s ease;
    user-select: none;
    text-align: center;
    aspect-ratio: 1; /* 使组件项成为正方形 */
    max-width: 100%; /* 确保不超出容器 */
    min-height: 60px; /* 进一步减小最小高度 */
    min-width: 60px; /* 进一步减小最小宽度 */
    height: auto; /* 让高度自适应 */
    font-size: 12px; /* 减小字体尺寸 */
}

.component-card .component-icon {
    margin-bottom: 4px; /* 减小组件图标与文字的间距 */
    font-size: 16px; /* 减小图标尺寸 */
}

.component-card .component-name {
    font-size: 11px; /* 减小名称字体 */
    margin-bottom: 1px;
}

.component-card .component-desc {
    font-size: 10px; /* 减小描述字体 */
}

.component-card:hover {
    border-color: #3b82f6;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
    transform: translateY(-2px);
}

.component-card.dragging {
    opacity: 0.5;
    border-color: #3b82f6;
    background-color: rgba(59, 130, 246, 0.05);
}

.component-icon {
    margin-bottom: 8px;
    font-size: 24px;
}

.component-info {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.component-name {
    font-weight: 500;
    color: #333;
    margin-bottom: 2px;
}

.component-desc {
    font-size: 12px;
    color: #666;
}
</style>