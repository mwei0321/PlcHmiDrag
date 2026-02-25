<template>
  <div class="common-layout">
    <el-container class="layout-container">
      <el-header class="layout-header">Header</el-header>
      <el-container class="layout-body">
        <!-- 左侧标签页：组件库、页面列表和变量管理 -->
        <el-aside class="layout-aside" width="350px">
          <el-tabs v-model="activeLeftTab" type="border-card" class="aside-tabs" @tab-click="handleTabChange">
            <el-tab-pane name="component" label="组件库">
              <template #label>
                <div class="tab-label">
                  <span>🧩 组件</span>
                </div>
              </template>
              <ComponentPool />
            </el-tab-pane>
            <el-tab-pane name="page" label="页面列表">
              <template #label>
                <div class="tab-label">
                  <span>📄 页面</span>
                </div>
              </template>
              <PageList />
            </el-tab-pane>
            <el-tab-pane name="variable" label="变量管理">
              <template #label>
                <div class="tab-label">
                  <span>⚙️ 变量</span>
                </div>
              </template>
            </el-tab-pane>
          </el-tabs>
        </el-aside>

        <!-- 根据左侧标签选择显示不同的主内容区域 -->
        <div v-if="activeLeftTab === 'variable'" class="variable-full-content">
          <VarManage class="full-width-var-manage" />
        </div>
        <el-container v-else class="main-content">
          <el-main class="canvas-main">
            <Canvas />
          </el-main>
          <el-aside class="layout-aside-right">
            <PropertyPanel />
          </el-aside>
        </el-container>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import Canvas from '@/components/editor/Canvas.vue';
import ComponentPool from '@/components/editor/ComponentPool.vue';
import PageList from '@/components/editor/PageList.vue';
import PropertyPanel from '@/components/editor/PropertyPanel.vue';
import VarManage from '@/components/editor/VarManage.vue'; // 新增变量管理组件
import { useEditorStore } from '@/stores/editor';
import { ref } from 'vue';

const editorStore = useEditorStore();
const activeLeftTab = ref('component'); // 默认选中组件库

// 修改为正确的参数类型
const handleTabChange = (pane: any, ev: Event) => {
  // 获取实际的标签名
  const tabName = pane.props?.name || '';
  // 处理标签切换逻辑
  console.log('Active tab changed to:', tabName);
};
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
  display: flex;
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

.main-content {
  flex: 1;
  display: flex;
}

.canvas-main {
  background-color: #f0f2f5;
  flex: 1;
  padding: 10px;
  border-left: 1px solid #888;
}

.layout-aside-right {
  width: 350px;
  background-color: #f5f5f5;
  height: 100%;
  border-left: 1px solid #888;
  overflow-y: auto;
}

.variable-full-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.full-width-var-manage {
  flex: 1;
  height: 100%;
}
</style>