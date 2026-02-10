<template>
  <div class="form-field">
    <label v-if="field.label">
      {{ field.label }}
      <span v-if="field.required" class="required">*</span>
    </label>
    <div class="checkbox-group">
      <div v-for="(option, index) in field.options" :key="index" class="checkbox-item">
        <input
          :id="`${field.id}-${index}`"
          type="checkbox"
          :value="option"
          :checked="isChecked(option)"
          @change="handleChange(option)"
        />
        <label :for="`${field.id}-${index}`">{{ option }}</label>
      </div>
    </div>
    <span v-if="error" class="error-message">{{ error }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  field: {
    type: Object,
    required: true
  },
  modelValue: {
    type: Array,
    default: () => []
  },
  error: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const isChecked = (option) => {
  return props.modelValue.includes(option)
}

const handleChange = (option) => {
  const newValue = [...props.modelValue]
  const index = newValue.indexOf(option)
  
  if (index > -1) {
    newValue.splice(index, 1)
  } else {
    newValue.push(option)
  }
  
  emit('update:modelValue', newValue)
}
</script>

<style scoped>
.form-field {
  margin-bottom: 1rem;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.required {
  color: #e74c3c;
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.checkbox-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.checkbox-item input[type="checkbox"] {
  width: auto;
  margin: 0;
}

.checkbox-item label {
  margin: 0;
  font-weight: normal;
  cursor: pointer;
}

.error-message {
  display: block;
  color: #e74c3c;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}
</style>
