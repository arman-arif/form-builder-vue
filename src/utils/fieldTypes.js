export const FIELD_TYPES = {
  TEXT: 'text',
  EMAIL: 'email',
  NUMBER: 'number',
  TEXTAREA: 'textarea',
  DROPDOWN: 'dropdown',
  CHECKBOX: 'checkbox',
  RADIO: 'radio'
}

export const FIELD_DEFINITIONS = [
  {
    type: FIELD_TYPES.TEXT,
    label: 'Text Input',
    icon: '📝',
    defaultConfig: {
      label: 'Text Field',
      placeholder: 'Enter text',
      required: false
    }
  },
  {
    type: FIELD_TYPES.EMAIL,
    label: 'Email',
    icon: '✉️',
    defaultConfig: {
      label: 'Email',
      placeholder: 'Enter email',
      required: false
    }
  },
  {
    type: FIELD_TYPES.NUMBER,
    label: 'Number',
    icon: '🔢',
    defaultConfig: {
      label: 'Number',
      placeholder: 'Enter number',
      required: false,
      min: null,
      max: null
    }
  },
  {
    type: FIELD_TYPES.TEXTAREA,
    label: 'Text Area',
    icon: '📄',
    defaultConfig: {
      label: 'Text Area',
      placeholder: 'Enter text',
      required: false,
      rows: 4
    }
  },
  {
    type: FIELD_TYPES.DROPDOWN,
    label: 'Dropdown',
    icon: '▼',
    defaultConfig: {
      label: 'Dropdown',
      required: false,
      options: ['Option 1', 'Option 2', 'Option 3']
    }
  },
  {
    type: FIELD_TYPES.CHECKBOX,
    label: 'Checkbox',
    icon: '☑️',
    defaultConfig: {
      label: 'Checkbox',
      required: false,
      options: ['Option 1', 'Option 2', 'Option 3']
    }
  },
  {
    type: FIELD_TYPES.RADIO,
    label: 'Radio Button',
    icon: '◉',
    defaultConfig: {
      label: 'Radio Button',
      required: false,
      options: ['Option 1', 'Option 2', 'Option 3']
    }
  }
]
