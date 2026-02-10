<template>
  <div class="field-palette">
    <h3>Field Types</h3>
    <div class="palette-items">
      <div
        v-for="fieldDef in fieldDefinitions"
        :key="fieldDef.type"
        class="palette-item"
        draggable="true"
        @dragstart="onDragStart($event, fieldDef.type)"
      >
        <span class="icon">{{ fieldDef.icon }}</span>
        <span class="label">{{ fieldDef.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { FIELD_DEFINITIONS } from '../../utils/fieldTypes.js'

const fieldDefinitions = FIELD_DEFINITIONS

const emit = defineEmits(['fieldDragStart'])

function onDragStart(event, fieldType) {
  event.dataTransfer.effectAllowed = 'copy'
  event.dataTransfer.setData('fieldType', fieldType)
  emit('fieldDragStart', fieldType)
}
</script>

<style scoped>
.field-palette {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

h3 {
  margin: 0 0 1rem 0;
  font-size: 1.1rem;
  color: #333;
}

.palette-items {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.palette-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: grab;
  transition: all 0.2s;
}

.palette-item:hover {
  border-color: #646cff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

.palette-item:active {
  cursor: grabbing;
}

.icon {
  font-size: 1.5rem;
}

.label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #333;
}
</style>
