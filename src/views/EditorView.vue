<template>
  <div class="common-layout">
    <el-container class="layout-container">
      <el-header class="layout-header">Header</el-header>
      <el-container class="layout-body">
        <el-aside class="layout-aside" width="200px">
          <ComponentPool />
        </el-aside>
        <el-main class="canvas-main">
          <Canvas />
        </el-main>
        <el-aside class="layout-aside" width="400px">
          <PropertyPanel />
        </el-aside>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import Canvas from '@/components/editor/Canvas.vue';
import ComponentPool from '@/components/editor/ComponentPool.vue';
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
  background-color: #f5f5f5;
  height: 100%;
}

.canvas-main {
  background-color: #f0f2f5;
  height: 100%;
  padding: 10px;
  border-left: 1px solid #888;
  border-right: 1px solid #888;
}
</style>