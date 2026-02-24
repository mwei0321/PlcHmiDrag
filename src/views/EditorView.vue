<template>
  <div class="common-layout">
    <el-container class="layout-container">
      <el-header class="layout-header">Header</el-header>
      <el-container class="layout-body">
        <el-aside class="layout-aside" width="350px">
          <el-tabs type="border-card" class="aside-tabs">
            <el-tab-pane label="组件库">
              <template #label>
                <div class="tab-label">
                  <span>🧩 组件</span>
                </div>
              </template>
              <ComponentPool />
            </el-tab-pane>
            <el-tab-pane label="页面列表">
              <template #label>
                <div class="tab-label">
                  <span>📄 页面</span>
                </div>
              </template>
              <PageList />
            </el-tab-pane>
          </el-tabs>
        </el-aside>
        <el-main class="canvas-main">
          <Canvas />
        </el-main>
        <el-aside class="layout-aside">
          <PropertyPanel />
        </el-aside>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import Canvas from '@/components/editor/Canvas.vue';
import ComponentPool from '@/components/editor/ComponentPool.vue';
import PageList from '@/components/editor/PageList.vue';
import PropertyPanel from '@/components/editor/PropertyPanel.vue';
import { useEditorStore } from '@/stores/editor';
import { useRouter } from 'vue-router';

const editorStore = useEditorStore();
const router = useRouter();


</script>
<style scoped>
.layout-container {
  height: 100vh;
}

.layout-header {
  border-bottom: 1px solid #888;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.layout-body {
  height: calc(100vh - 60px);
}

.layout-aside {
  width: 350px;
  background-color: #f5f5f5;
  height: 100%;
  border-right: 1px solid #888;
}

.aside-tabs {
  height: 100%;
  border: none;
  box-shadow: none;
  display: flex;
  flex-direction: column;
}

.aside-tabs :deep(.el-tabs__content) {
  flex: 1;
  padding: 0;
  overflow: hidden;
}

.aside-tabs :deep(.el-tab-pane) {
  height: 100%;
  overflow: hidden;
}

.tab-label {
  padding: 8px 0;
}

.canvas-main {
  background-color: #f0f2f5;
  height: 100%;
  padding: 10px;
  border-left: 1px solid #888;
  border-right: 1px solid #888;
}
</style>