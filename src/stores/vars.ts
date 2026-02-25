import type { VarItemIF } from '@/types/var_type';
import { defineStore } from 'pinia';

export const useVarsStore = defineStore('var', {
  state: () => ({
    vars: [] as VarItemIF[],
  }),

  getters: {
    // 获取所有变量
    getAllVars: (state) => state.vars,
    // 根据ID获取单个变量
    getVarById: (state) => (id: string) => {
      return state.vars.find(varItem => varItem.id === id);
    },
    // 根据名称获取变量
    getVarByName: (state) => (name: string) => {
      return state.vars.find(varItem => varItem.name === name);
    },
    // 获取变量数量
    getVarCount: (state) => state.vars.length,
  },

  actions: {
    // 初始化变量列表
    initVars(vars: VarItemIF[]) {
      this.vars = vars;
    },

    // 添加新变量
    addVar(varItem: VarItemIF) {
      // 检查是否已存在同名变量
      if (this.getVarByName(varItem.name)) {
        throw new Error(`变量 "${varItem.name}" 已存在`);
      }
      this.vars.push(varItem);
    },

    // 更新变量
    updateVar(id: string, updates: Partial<VarItemIF>) {
      const index = this.vars.findIndex(varItem => varItem.id === id);
      if (index !== -1) {
        this.vars[index] = { ...this.vars[index], ...updates } as VarItemIF;
      }
    },

    // 删除变量
    deleteVar(id: string) {
      const index = this.vars.findIndex(varItem => varItem.id === id);
      if (index !== -1) {
        this.vars.splice(index, 1);
      }
    },

    // 批量删除变量
    batchDeleteVar(ids: string[]) {
      this.vars = this.vars.filter(varItem => !ids.includes(varItem.id));
    },

    // 清空所有变量
    clearAllVars() {
      this.vars = [];
    }
  }
});