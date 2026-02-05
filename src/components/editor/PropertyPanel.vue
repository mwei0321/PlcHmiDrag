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
            <div class="property-item">
                <label>组件标题:</label>
                <input type="text" v-model="currentWidget.title" class="property-input" />
            </div>

            <div class="property-item">
                <label>组件值:</label>
                <input type="text" v-model="currentWidget.value" class="property-input" />
            </div>

            <div class="property-item">
                <label>地址:</label>
                <input type="text" v-model="currentWidget.addr" class="property-input" />
            </div>

            <h3>样式配置</h3>
            <div class="property-row">
                <div class="property-item">
                    <label>X坐标:</label>
                    <input @blur="updateStyle" v-model="styles.left" class="property-input" />
                </div>
                <div class="property-item">
                    <label>Y坐标:</label>
                    <input @blur="updateStyle" v-model="styles.top" class="property-input" />
                </div>
            </div>

            <div class="property-row">
                <div class="property-item">
                    <label>宽度:</label>
                    <input @blur="updateStyle" v-model="styles.width" class="property-input" />
                </div>
                <div class="property-item">
                    <label>高度:</label>
                    <input @blur="updateStyle" v-model="styles.height" class="property-input" />
                </div>
            </div>

            <div class="property-item">
                <label>背景颜色:</label>
                <input type="color" @blur="updateStyle" v-model="styles.backgroundColor" class="property-color" />
            </div>

            <div class="property-item">
                <label>文字颜色:</label>
                <input type="color" @blur="updateStyle" v-model="styles.color" class="property-color" />
            </div>

            <div class="property-item">
                <label>字体大小:</label>
                <input type="text" @blur="updateStyle" v-model="styles.fontSize" class="property-input" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useEditorStore } from '@/stores/editor';
import { serializeStyles } from '@/types/widget_types';
import { computed } from 'vue';

const editorStore = useEditorStore()
const styles = ref<Record<string, string>>({
    'width': '120px',
    'height': '40px',
    'backgroundColor': '#ffffff',
    'fontSize': '14px',
    'color': '#333333',
})

// 使用计算属性，仅在selectedWidgetId变化时重新计算
const currentWidget = computed(() => {
    if (!editorStore.selectedWidgetId) return null
    return editorStore.findWidgetById(editorStore.selectedWidgetId);
})

// 更新样式
const updateStyle = () => {
    if (currentWidget.value) {
        currentWidget.value.style = serializeStyles(styles.value);
        console.log(currentWidget.value.style)
    }
};

</script>

<style scoped>
.property-panel {
    width: 500px;
    padding: 16px;
    border-left: 1px solid #eee;
    background: white;
    height: 100vh;
    overflow-y: auto;
}

.panel-header h3 {
    margin: 0 0 8px 0;
    font-size: 16px;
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

.property-row .property-item {
    /* flex: 1; */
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
</style>