<template>
  <div class="page-list">
    <div class="list-header">
      <h3>页面列表</h3>
      <el-button type="primary" size="small" @click="createNewPage">新建页面</el-button>
    </div>
    
    <div class="page-items">
      <div 
        v-for="(page, index) in pages" 
        :key="page.id"
        class="page-item"
        :class="{ active: currentPageId === page.id }"
        @click="selectPage(page.id)"
      >
        <div class="page-icon">📄</div>
        <div class="page-info">
          <div class="page-title">{{ page.title }}</div>
          <div class="page-meta">{{ page.updatedAt }} • {{ page.widgetCount }} 个组件</div>
        </div>
        <div class="page-actions">
          <el-button 
            size="small" 
            type="danger" 
            link
            @click.stop="deletePage(index)"
            :disabled="pages.length <= 1"
          >
            删除
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';

interface Page {
  id: string;
  title: string;
  updatedAt: string;
  widgetCount: number;
}

const pages = ref<Page[]>([
  {
    id: 'page-1',
    title: '首页',
    updatedAt: '今天 10:30',
    widgetCount: 5
  },
  {
    id: 'page-2',
    title: '仪表盘',
    updatedAt: '昨天 15:45',
    widgetCount: 12
  },
  {
    id: 'page-3',
    title: '报表',
    updatedAt: '2026-02-05',
    widgetCount: 8
  }
]);

const currentPageId = ref('page-1');

const createNewPage = () => {
  const newPage: Page = {
    id: `page-${Date.now()}`,
    title: `新页面 ${pages.value.length + 1}`,
    updatedAt: '刚刚',
    widgetCount: 0
  };
  pages.value.push(newPage);
  selectPage(newPage.id);
};

const selectPage = (id: string) => {
  currentPageId.value = id;
};

const deletePage = (index: number) => {
  if (pages.value.length <= 1) return;
  pages.value.splice(index, 1);
  if (pages.value.length > 0 && pages.value[0]) {
    currentPageId.value = pages.value[0].id;
  } else {
    // 当没有页面时，将当前页面ID设置为空字符串
    currentPageId.value = '';
  }
};
</script>

<style scoped>
.page-list {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.list-header {
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.list-header h3 {
  margin: 0;
}

.page-items {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
}

.page-item {
  display: flex;
  align-items: center;
  padding: 12px;
  margin-bottom: 8px;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.page-item:hover {
  border-color: #3b82f6;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.1);
}

.page-item.active {
  border-color: #3b82f6;
  background-color: #eff6ff;
}

.page-icon {
  font-size: 20px;
  margin-right: 12px;
}

.page-info {
  flex: 1;
}

.page-title {
  font-weight: 500;
  color: #333;
}

.page-meta {
  font-size: 12px;
  color: #666;
  margin-top: 2px;
}

.page-actions {
  display: flex;
  align-items: center;
}
</style>