<template>
  <div class="form-field">
    <label v-if="field.label">
      {{ field.label }}
      <span v-if="field.required" class="required">*</span>
    </label>
    <div class="radio-group">
      <div v-for="(option, index) in field.options" :key="index" class="radio-item">
        <input
          :id="`${field.id}-${index}`"
          type="radio"
          :name="field.id"
          :value="option"
          :checked="modelValue === option"
          @change="$emit('update:modelValue', option)"
        />
        <label :for="`${field.id}-${index}`">{{ option }}</label>
      </div>
    </div>
    <span v-if="error" class="error-message">{{ error }}</span>
  </div>
</template>

<script setup>
defineProps({
  field: {
    type: Object,
    required: true
  },
  modelValue: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])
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

.radio-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.radio-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.radio-item input[type="radio"] {
  width: auto;
  margin: 0;
}

.radio-item label {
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
