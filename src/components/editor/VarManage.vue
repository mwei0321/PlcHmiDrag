<template>
  <div class="var-manage-container">
    <div class="var-header">
      <h3>变量管理</h3>
      <el-button type="primary" @click="addVariable">新增变量</el-button>
    </div>

    <el-table :data="varStore.getAllVars" style="width: 100%; height: 100%; flex: 1;" border>
      <el-table-column prop="name" label="变量名" width="200">
        <template #default="{ row }">
          <el-input v-model="row.name" placeholder="请输入变量名" @blur="validateVarName(row)"></el-input>
        </template>
      </el-table-column>

      <el-table-column prop="type" label="数据类型" width="120">
        <template #default="{ row }">
          <el-select v-model="row.type" placeholder="选择类型" @change="updateVariableType(row)">
            <el-option v-for="(v, key) in varType" :key="key" :label="v.name" :value="v.name"></el-option>
          </el-select>
        </template>
      </el-table-column>

      <el-table-column prop="length" label="占用长度" width="120">
        <template #default="{ row }">
          {{ getLengthByType(row.type) }}
        </template>
      </el-table-column>

      <el-table-column prop="value" label="地址值" width="150">
        <template #default="{ row }">
          <el-input v-model="row.value" :placeholder="getValuePlaceholder(row.type)" @input="updateVariableValue(row)"></el-input>
        </template>
      </el-table-column>

      <el-table-column prop="description" label="描述">
        <template #default="{ row }">
          <el-input v-model="row.description" placeholder="描述信息" @input="updateVariableDescription(row)"></el-input>
        </template>
      </el-table-column>

      <el-table-column label="操作" width="120">
        <template #default="{ row, $index }">
          <el-button type="danger" @click="deleteVariable(row, $index)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { useVarsStore } from '@/stores/vars';
import type { VarItemIF } from '@/types/var_type';
import { varType } from '@/types/var_type';
import { generateId } from '@/utils/id_generate';
import { ElMessage, ElMessageBox } from 'element-plus';
import { onMounted } from 'vue';

const varStore = useVarsStore();

// 初始化一些示例变量
onMounted(() => {
  // 如果store中没有变量，初始化一些示例变量
  if (varStore.getVarCount === 0) {
    const sampleVars: VarItemIF[] = [];
    varStore.initVars(sampleVars);
  }
});

const addVariable = () => {
  const newVar: VarItemIF = {
    id: 'var_' + generateId("var"),
    name: 'new_variable',
    type: 'int8', // 默认类型为int8
    value: '',
    description: ''
  };
  try {
    varStore.addVar(newVar);
    ElMessage.success('变量添加成功');
  } catch (e: any) {
    ElMessage.error(e.message || '添加变量失败');
  }
};

const deleteVariable = (row: VarItemIF, index: number) => {
  ElMessageBox.confirm(`确定要删除变量 "${row.name}" 吗？`, '确认删除')
    .then(() => {
      varStore.deleteVar(row.id);
      ElMessage.success('变量删除成功');
    })
    .catch(() => {
      // 用户取消删除
    });
};

const validateVarName = (row: VarItemIF) => {
  if (!row.name || row.name.trim() === '') {
    ElMessage.error('变量名不能为空');
    return false;
  }
  // 在store中检查是否有重复名称（排除当前变量）
  const duplicateVar = varStore.getAllVars.find((v: VarItemIF) => v.name === row.name && v.id !== row.id);
  if (duplicateVar) {
    ElMessage.error('变量名已存在');
    return false;
  }
  varStore.updateVar(row.id, { name: row.name });
  return true;
};

const updateVariableType = (row: VarItemIF) => {
  varStore.updateVar(row.id, { type: row.type });
};

const updateVariableValue = (row: VarItemIF) => {
  varStore.updateVar(row.id, { value: row.value });
};

const updateVariableDescription = (row: VarItemIF) => {
  varStore.updateVar(row.id, { description: row.description });
};

const getValuePlaceholder = (type: string) => {
  switch (type) {
    case 'int8':
    case 'uint8':
    case 'int16':
    case 'uint16':
    case 'int32':
    case 'uint32':
    case 'float':
    case 'bool':
      return 'true/false';
    case 'string':
      return '输入字符串';
    default:
      return '输入值';
  }
};

const getLengthByType = (type: string) => {
  const typeInfo = varType[type as keyof typeof varType];
  return typeInfo ? `${typeInfo.length} 字节` : 'N/A';
};
</script>

<style scoped>
.var-manage-container {
  padding: 10px;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.var-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  flex-shrink: 0;
}

.var-header h3 {
  margin: 0;
  font-size: 16px;
}

:deep(.el-table) {
  flex: 1;
  overflow: auto;
}
</style>