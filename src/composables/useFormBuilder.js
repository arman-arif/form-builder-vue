import { ref } from 'vue'
import { FIELD_DEFINITIONS } from '../utils/fieldTypes.js'

export function useFormBuilder() {
  const formSchema = ref({
    id: generateId(),
    name: 'Untitled Form',
    description: '',
    fields: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  })

  const selectedField = ref(null)

  function generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  function addField(fieldType) {
    const fieldDef = FIELD_DEFINITIONS.find(f => f.type === fieldType)
    if (!fieldDef) return

    const newField = {
      id: generateId(),
      type: fieldType,
      ...fieldDef.defaultConfig
    }

    formSchema.value.fields.push(newField)
    formSchema.value.updatedAt = new Date().toISOString()
    return newField
  }

  function removeField(fieldId) {
    const index = formSchema.value.fields.findIndex(f => f.id === fieldId)
    if (index > -1) {
      formSchema.value.fields.splice(index, 1)
      formSchema.value.updatedAt = new Date().toISOString()
      if (selectedField.value?.id === fieldId) {
        selectedField.value = null
      }
    }
  }

  function updateField(fieldId, updates) {
    const field = formSchema.value.fields.find(f => f.id === fieldId)
    if (field) {
      Object.assign(field, updates)
      formSchema.value.updatedAt = new Date().toISOString()
    }
  }

  function selectField(field) {
    selectedField.value = field
  }

  function duplicateField(fieldId) {
    const field = formSchema.value.fields.find(f => f.id === fieldId)
    if (field) {
      const newField = {
        ...JSON.parse(JSON.stringify(field)),
        id: generateId()
      }
      const index = formSchema.value.fields.findIndex(f => f.id === fieldId)
      formSchema.value.fields.splice(index + 1, 0, newField)
      formSchema.value.updatedAt = new Date().toISOString()
    }
  }

  function loadFormSchema(schema) {
    formSchema.value = schema
  }

  function resetForm() {
    formSchema.value = {
      id: generateId(),
      name: 'Untitled Form',
      description: '',
      fields: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    selectedField.value = null
  }

  return {
    formSchema,
    selectedField,
    addField,
    removeField,
    updateField,
    selectField,
    duplicateField,
    loadFormSchema,
    resetForm
  }
}
