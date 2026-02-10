<template>
  <div class="form-field">
    <label v-if="field.label" :for="field.id">
      {{ field.label }}
      <span v-if="field.required" class="required">*</span>
    </label>
    <select
      :id="field.id"
      :required="field.required"
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
      class="field-select"
    >
      <option value="">Select an option</option>
      <option v-for="(option, index) in field.options" :key="index" :value="option">
        {{ option }}
      </option>
    </select>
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

.field-select {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  background-color: white;
  box-sizing: border-box;
}

.field-select:focus {
  outline: none;
  border-color: #646cff;
  box-shadow: 0 0 0 2px rgba(100, 108, 255, 0.1);
}

.error-message {
  display: block;
  color: #e74c3c;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}
</style>
