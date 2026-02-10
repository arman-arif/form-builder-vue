<template>
  <div class="form-builder">
    <div class="builder-header">
      <div class="form-meta">
        <input
          type="text"
          v-model="formSchema.name"
          class="form-name-input"
          placeholder="Form Name"
        />
        <input
          type="text"
          v-model="formSchema.description"
          class="form-description-input"
          placeholder="Form Description (optional)"
        />
      </div>
      <div class="builder-actions">
        <button @click="handleSave" class="btn btn-primary">💾 Save</button>
        <button @click="handleExport" class="btn">📤 Export JSON</button>
        <button @click="showPreview = !showPreview" class="btn">
          {{ showPreview ? '🔧 Edit' : '👁️ Preview' }}
        </button>
        <button @click="handleNew" class="btn btn-secondary">📄 New</button>
      </div>
    </div>

    <div v-if="!showPreview" class="builder-content">
      <div class="builder-sidebar">
        <FieldPalette @fieldDragStart="handleFieldDragStart" />
      </div>
      
      <div class="builder-main">
        <FormCanvas
          :fields="formSchema.fields"
          :selectedField="selectedField"
          @addField="addField"
          @removeField="removeField"
          @selectField="selectField"
          @duplicateField="duplicateField"
          @reorderFields="reorderFields"
        />
      </div>
      
      <div class="builder-sidebar">
        <FieldConfig
          :field="selectedField"
          @update="updateField"
        />
      </div>
    </div>

    <div v-else class="preview-container">
      <FormPreview :formSchema="formSchema" @back="showPreview = false" />
    </div>

    <div v-if="showSaveMessage" class="save-message">
      {{ saveMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useFormBuilder } from '../../composables/useFormBuilder.js'
import { useFormStorage } from '../../composables/useFormStorage.js'
import FieldPalette from './FieldPalette.vue'
import FormCanvas from './FormCanvas.vue'
import FieldConfig from './FieldConfig.vue'
import FormPreview from '../preview/FormPreview.vue'

const {
  formSchema,
  selectedField,
  addField,
  removeField,
  updateField,
  selectField,
  duplicateField,
  resetForm
} = useFormBuilder()

const { saveForm, exportForm } = useFormStorage()

const showPreview = ref(false)
const showSaveMessage = ref(false)
const saveMessage = ref('')

function handleFieldDragStart(fieldType) {
  // Optional: Handle drag start if needed
}

function reorderFields(newOrder) {
  formSchema.value.fields = newOrder
  formSchema.value.updatedAt = new Date().toISOString()
}

function handleSave() {
  const success = saveForm(formSchema.value)
  if (success) {
    saveMessage.value = '✅ Form saved successfully!'
  } else {
    saveMessage.value = '❌ Failed to save form'
  }
  showSaveMessage.value = true
  setTimeout(() => {
    showSaveMessage.value = false
  }, 3000)
}

function handleExport() {
  exportForm(formSchema.value)
}

function handleNew() {
  if (formSchema.value.fields.length > 0) {
    if (confirm('Create a new form? Unsaved changes will be lost.')) {
      resetForm()
    }
  } else {
    resetForm()
  }
}
</script>

<style scoped>
.form-builder {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
}

.builder-header {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-meta {
  margin-bottom: 1rem;
}

.form-name-input {
  width: 100%;
  font-size: 1.5rem;
  font-weight: 600;
  padding: 0.5rem;
  border: 2px solid transparent;
  border-radius: 4px;
  margin-bottom: 0.5rem;
  box-sizing: border-box;
}

.form-name-input:focus {
  outline: none;
  border-color: #646cff;
}

.form-description-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}

.form-description-input:focus {
  outline: none;
  border-color: #646cff;
}

.builder-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.6rem 1.2rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s;
}

.btn:hover {
  border-color: #646cff;
  transform: translateY(-1px);
}

.btn-primary {
  background: #646cff;
  color: white;
  border-color: #646cff;
}

.btn-primary:hover {
  background: #535bf2;
}

.btn-secondary {
  background: #f0f0f0;
}

.builder-content {
  display: grid;
  grid-template-columns: 250px 1fr 300px;
  gap: 1.5rem;
}

.builder-sidebar {
  min-width: 0;
}

.builder-main {
  min-width: 0;
}

.preview-container {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.save-message {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  padding: 1rem 1.5rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-weight: 500;
  z-index: 1000;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    transform: translateY(100px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@media (max-width: 1024px) {
  .builder-content {
    grid-template-columns: 1fr;
  }
  
  .builder-sidebar {
    order: 2;
  }
  
  .builder-main {
    order: 1;
  }
}
</style>
