import { ref, computed } from 'vue'

export function useFormBuilder() {
  const formElements = ref([])
  const selectedElementId = ref(null)
  const formTitle = ref('Untitled Form')
  const isDragging = ref(false)

  const selectedElement = computed(() => {
    return formElements.value.find((el) => el.id === selectedElementId.value) || null
  })

  const toolboxElements = [
    {
      type: 'paragraph',
      label: 'Paragraph Text',
      content: 'Enter your text content here...',
      required: false,
    },
    { type: 'text', label: 'Single Line Text', placeholder: 'Enter text', required: false },
    {
      type: 'textarea',
      label: 'Multi-line Text',
      placeholder: 'Enter multiple lines',
      required: false,
    },
    { type: 'number', label: 'Number', placeholder: '0', required: false },
    { type: 'email', label: 'Email', placeholder: 'example@email.com', required: false },
    { type: 'phone', label: 'Phone', placeholder: '(123) 456-7890', required: false },
    {
      type: 'currency',
      label: 'Currency',
      placeholder: '0.00',
      currencySymbol: '$',
      required: false,
    },
    {
      type: 'dropdown',
      label: 'Drop Down',
      required: false,
      options: [
        { label: 'Option 1', value: 'option1' },
        { label: 'Option 2', value: 'option2' },
      ],
    },
    {
      type: 'radio',
      label: 'Radio',
      required: false,
      options: [
        { label: 'Choice 1', value: 'choice1' },
        { label: 'Choice 2', value: 'choice2' },
      ],
    },
    {
      type: 'checkbox',
      label: 'Checkbox',
      required: false,
      options: [
        { label: 'Choice 1', value: 'choice1' },
        { label: 'Choice 2', value: 'choice2' },
      ],
    },
    {
      type: 'multiple-choice',
      label: 'Multiple Choice',
      required: false,
      options: [
        { label: 'Choice 1', value: 'choice1' },
        { label: 'Choice 2', value: 'choice2' },
      ],
    },
    { type: 'date', label: 'Date Picker', required: false },
    { type: 'file', label: 'File Upload', required: false, maxFileSize: 5 }, // MB
    { type: 'image', label: 'Image Upload', required: false, maxFileSize: 2 }, // MB
  ]

  let idCounter = 0
  const createClone = (element) => {
    const id = `${element.type}_${Date.now()}_${idCounter++}`
    return {
      ...JSON.parse(JSON.stringify(element)),
      id,
    }
  }

  const selectElement = (id) => {
    selectedElementId.value = id
  }

  const removeElement = (id) => {
    const index = formElements.value.findIndex((el) => el.id === id)
    if (index !== -1) {
      formElements.value.splice(index, 1)
      if (selectedElementId.value === id) {
        selectedElementId.value = null
      }
    }
  }

  const updateElement = (id, updates) => {
    const index = formElements.value.findIndex((el) => el.id === id)
    if (index !== -1) {
      formElements.value[index] = { ...formElements.value[index], ...updates }
    }
  }

  const addElement = (element) => {
    const newElement = createClone(element)
    formElements.value.push(newElement)
    selectElement(newElement.id)
  }

  return {
    formElements,
    selectedElementId,
    selectedElement,
    formTitle,
    isDragging,
    toolboxElements,
    createClone,
    selectElement,
    removeElement,
    updateElement,
    addElement,
  }
}
