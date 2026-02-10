<template>
  <div v-if="field" class="field-config">
    <h3>Field Settings</h3>
    
    <div class="config-group">
      <label>Field Label</label>
      <input
        type="text"
        v-model="localField.label"
        @input="updateField"
        class="config-input"
      />
    </div>

    <div v-if="['text', 'email', 'number', 'textarea'].includes(field.type)" class="config-group">
      <label>Placeholder</label>
      <input
        type="text"
        v-model="localField.placeholder"
        @input="updateField"
        class="config-input"
      />
    </div>

    <div v-if="field.type === 'number'" class="config-group">
      <label>Min Value</label>
      <input
        type="number"
        v-model="localField.min"
        @input="updateField"
        class="config-input"
      />
    </div>

    <div v-if="field.type === 'number'" class="config-group">
      <label>Max Value</label>
      <input
        type="number"
        v-model="localField.max"
        @input="updateField"
        class="config-input"
      />
    </div>

    <div v-if="field.type === 'textarea'" class="config-group">
      <label>Rows</label>
      <input
        type="number"
        v-model.number="localField.rows"
        @input="updateField"
        min="2"
        max="20"
        class="config-input"
      />
    </div>

    <div v-if="['dropdown', 'checkbox', 'radio'].includes(field.type)" class="config-group">
      <label>Options (one per line)</label>
      <textarea
        v-model="optionsText"
        @input="updateOptions"
        rows="6"
        class="config-textarea"
      ></textarea>
    </div>

    <div class="config-group">
      <label class="checkbox-label">
        <input
          type="checkbox"
          v-model="localField.required"
          @change="updateField"
        />
        <span>Required field</span>
      </label>
    </div>
  </div>
  
  <div v-else class="field-config empty">
    <p>Select a field to configure its settings</p>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  field: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['update'])

const localField = ref({})
const optionsText = ref('')

watch(() => props.field, (newField) => {
  if (newField) {
    localField.value = { ...newField }
    if (newField.options && Array.isArray(newField.options)) {
      optionsText.value = newField.options.join('\n')
    }
  }
}, { immediate: true })

function updateField() {
  emit('update', props.field.id, { ...localField.value })
}

function updateOptions() {
  localField.value.options = optionsText.value
    .split('\n')
    .map(o => o.trim())
    .filter(o => o.length > 0)
  updateField()
}
</script>

<style scoped>
.field-config {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  height: fit-content;
}

.field-config.empty {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  color: #999;
}

h3 {
  margin: 0 0 1rem 0;
  font-size: 1.1rem;
  color: #333;
}

.config-group {
  margin-bottom: 1rem;
}

.config-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  font-size: 0.9rem;
  color: #555;
}

.config-input,
.config-textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
  font-family: inherit;
  box-sizing: border-box;
}

.config-input:focus,
.config-textarea:focus {
  outline: none;
  border-color: #646cff;
}

.config-textarea {
  resize: vertical;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  margin: 0;
}

.checkbox-label span {
  font-weight: normal;
}
</style>
