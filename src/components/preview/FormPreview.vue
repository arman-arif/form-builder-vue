<template>
  <div class="form-preview">
    <div class="preview-header">
      <h2>{{ formSchema.name }}</h2>
      <p v-if="formSchema.description" class="form-description">{{ formSchema.description }}</p>
    </div>

    <form @submit.prevent="handleSubmit" class="preview-form">
      <div v-for="field in formSchema.fields" :key="field.id">
        <component
          :is="getFieldComponent(field.type)"
          :field="field"
          v-model="formData[field.id]"
          :error="errors[field.id]"
        />
      </div>

      <div class="form-actions">
        <button type="submit" class="btn btn-submit">Submit</button>
        <button type="button" @click="handleReset" class="btn btn-reset">Reset</button>
      </div>
    </form>

    <div v-if="showSuccess" class="success-message">
      ✅ Form submitted successfully!
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useSubmissions } from '../../composables/useSubmissions.js'
import InputField from '../fields/InputField.vue'
import TextareaField from '../fields/TextareaField.vue'
import DropdownField from '../fields/DropdownField.vue'
import CheckboxField from '../fields/CheckboxField.vue'
import RadioField from '../fields/RadioField.vue'

const props = defineProps({
  formSchema: {
    type: Object,
    required: true
  }
})

const { saveSubmission } = useSubmissions()

const formData = reactive({})
const errors = reactive({})
const showSuccess = ref(false)

// Initialize form data
props.formSchema.fields.forEach(field => {
  if (field.type === 'checkbox') {
    formData[field.id] = []
  } else {
    formData[field.id] = ''
  }
})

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

function validateForm() {
  Object.keys(errors).forEach(key => delete errors[key])
  
  let isValid = true
  
  props.formSchema.fields.forEach(field => {
    if (field.required) {
      const value = formData[field.id]
      
      if (Array.isArray(value)) {
        if (value.length === 0) {
          errors[field.id] = 'This field is required'
          isValid = false
        }
      } else if (!value || value.trim() === '') {
        errors[field.id] = 'This field is required'
        isValid = false
      }
    }
    
    // Email validation
    if (field.type === 'email' && formData[field.id]) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData[field.id])) {
        errors[field.id] = 'Please enter a valid email'
        isValid = false
      }
    }
    
    // Number validation
    if (field.type === 'number' && formData[field.id]) {
      const num = Number(formData[field.id])
      if (field.min !== null && field.min !== undefined && num < field.min) {
        errors[field.id] = `Minimum value is ${field.min}`
        isValid = false
      }
      if (field.max !== null && field.max !== undefined && num > field.max) {
        errors[field.id] = `Maximum value is ${field.max}`
        isValid = false
      }
    }
  })
  
  return isValid
}

function handleSubmit() {
  if (validateForm()) {
    saveSubmission(props.formSchema.id, { ...formData })
    showSuccess.value = true
    
    setTimeout(() => {
      showSuccess.value = false
    }, 3000)
    
    handleReset()
  }
}

function handleReset() {
  props.formSchema.fields.forEach(field => {
    if (field.type === 'checkbox') {
      formData[field.id] = []
    } else {
      formData[field.id] = ''
    }
  })
  Object.keys(errors).forEach(key => delete errors[key])
}
</script>

<style scoped>
.form-preview {
  max-width: 600px;
  margin: 0 auto;
}

.preview-header {
  text-align: center;
  margin-bottom: 2rem;
}

.preview-header h2 {
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
  color: #333;
}

.form-description {
  color: #666;
  font-size: 1rem;
  margin: 0;
}

.preview-form {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e0e0e0;
}

.btn {
  flex: 1;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-submit {
  background: #646cff;
  color: white;
}

.btn-submit:hover {
  background: #535bf2;
  transform: translateY(-1px);
}

.btn-reset {
  background: #f0f0f0;
  color: #333;
}

.btn-reset:hover {
  background: #e0e0e0;
}

.success-message {
  margin-top: 1rem;
  padding: 1rem;
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
  border-radius: 6px;
  text-align: center;
  font-weight: 500;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
