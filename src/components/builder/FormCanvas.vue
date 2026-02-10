<template>
  <div
    class="form-canvas"
    @drop="onDrop"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    :class="{ 'drag-over': isDragOver }"
  >
    <div v-if="fields.length === 0" class="empty-state">
      <p>👆 Drag and drop fields here to build your form</p>
    </div>
    
    <VueDraggable
      v-else
      v-model="fieldList"
      :animation="200"
      handle=".drag-handle"
      class="fields-list"
    >
      <div
        v-for="field in fieldList"
        :key="field.id"
        class="field-item"
        :class="{ 'selected': selectedField?.id === field.id }"
        @click="$emit('selectField', field)"
      >
        <div class="field-header">
          <span class="drag-handle">⋮⋮</span>
          <span class="field-type">{{ getFieldLabel(field.type) }}</span>
          <div class="field-actions">
            <button @click.stop="$emit('duplicateField', field.id)" class="btn-icon" title="Duplicate">
              📋
            </button>
            <button @click.stop="$emit('removeField', field.id)" class="btn-icon btn-delete" title="Delete">
              🗑️
            </button>
          </div>
        </div>
        <div class="field-preview">
          <component
            :is="getFieldComponent(field.type)"
            :field="field"
            :modelValue="previewValues[field.id]"
            disabled
          />
        </div>
      </div>
    </VueDraggable>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import { FIELD_DEFINITIONS } from '../../utils/fieldTypes.js'
import InputField from '../fields/InputField.vue'
import TextareaField from '../fields/TextareaField.vue'
import DropdownField from '../fields/DropdownField.vue'
import CheckboxField from '../fields/CheckboxField.vue'
import RadioField from '../fields/RadioField.vue'

const props = defineProps({
  fields: {
    type: Array,
    required: true
  },
  selectedField: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['addField', 'removeField', 'selectField', 'duplicateField', 'reorderFields'])

const isDragOver = ref(false)
const previewValues = ref({})

const fieldList = computed({
  get: () => props.fields,
  set: (value) => emit('reorderFields', value)
})

function onDragOver(event) {
  event.preventDefault()
  event.dataTransfer.dropEffect = 'copy'
  isDragOver.value = true
}

function onDragLeave(event) {
  if (event.target.classList.contains('form-canvas')) {
    isDragOver.value = false
  }
}

function onDrop(event) {
  event.preventDefault()
  isDragOver.value = false
  
  const fieldType = event.dataTransfer.getData('fieldType')
  if (fieldType) {
    emit('addField', fieldType)
  }
}

function getFieldLabel(type) {
  const fieldDef = FIELD_DEFINITIONS.find(f => f.type === type)
  return fieldDef ? fieldDef.label : type
}

function getFieldComponent(type) {
  const componentMap = {
    text: InputField,
    email: InputField,
    number: InputField,
    textarea: TextareaField,
    dropdown: DropdownField,
    checkbox: CheckboxField,
    radio: RadioField
  }
  return componentMap[type] || InputField
}
</script>

<style scoped>
.form-canvas {
  min-height: 400px;
  background: white;
  border: 2px dashed #ddd;
  border-radius: 8px;
  padding: 1rem;
  transition: all 0.2s;
}

.form-canvas.drag-over {
  border-color: #646cff;
  background-color: #f0f0ff;
}

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: #999;
  font-size: 1.1rem;
}

.fields-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field-item {
  background: #f8f9fa;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.2s;
}

.field-item:hover {
  border-color: #646cff;
}

.field-item.selected {
  border-color: #646cff;
  box-shadow: 0 0 0 3px rgba(100, 108, 255, 0.1);
}

.field-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #e0e0e0;
}

.drag-handle {
  cursor: grab;
  color: #999;
  font-size: 1.2rem;
  user-select: none;
}

.drag-handle:active {
  cursor: grabbing;
}

.field-type {
  flex: 1;
  font-weight: 600;
  color: #333;
}

.field-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-icon {
  background: none;
  border: none;
  padding: 0.25rem;
  cursor: pointer;
  font-size: 1.2rem;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.btn-icon:hover {
  opacity: 1;
}

.btn-delete:hover {
  transform: scale(1.1);
}

.field-preview {
  pointer-events: none;
  opacity: 0.9;
}
</style>
