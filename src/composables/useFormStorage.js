import { ref } from 'vue'

const STORAGE_KEY = 'form-builder-forms'

export function useFormStorage() {
  const forms = ref([])

  function loadForms() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      forms.value = stored ? JSON.parse(stored) : []
      return forms.value
    } catch (error) {
      console.error('Error loading forms:', error)
      return []
    }
  }

  function saveForm(formSchema) {
    try {
      loadForms()
      const existingIndex = forms.value.findIndex(f => f.id === formSchema.id)
      
      if (existingIndex > -1) {
        forms.value[existingIndex] = formSchema
      } else {
        forms.value.push(formSchema)
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(forms.value))
      return true
    } catch (error) {
      console.error('Error saving form:', error)
      return false
    }
  }

  function deleteForm(formId) {
    try {
      loadForms()
      forms.value = forms.value.filter(f => f.id !== formId)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(forms.value))
      return true
    } catch (error) {
      console.error('Error deleting form:', error)
      return false
    }
  }

  function getForm(formId) {
    loadForms()
    return forms.value.find(f => f.id === formId)
  }

  function exportForm(formSchema) {
    const dataStr = JSON.stringify(formSchema, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${formSchema.name.replace(/\s+/g, '-').toLowerCase()}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  function importForm(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const formSchema = JSON.parse(e.target.result)
          // Validate basic structure
          if (!formSchema.fields || !Array.isArray(formSchema.fields)) {
            throw new Error('Invalid form schema')
          }
          resolve(formSchema)
        } catch (error) {
          reject(error)
        }
      }
      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsText(file)
    })
  }

  return {
    forms,
    loadForms,
    saveForm,
    deleteForm,
    getForm,
    exportForm,
    importForm
  }
}
