<script setup>
import { Settings, X, PlusCircle } from 'lucide-vue-next'

const props = defineProps({
  element: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['update'])

const updateProperty = (key, value) => {
  emit('update', { ...props.element, [key]: value })
}

const addOption = () => {
  const options = [...(props.element.options || [])]
  const nextId = options.length + 1
  options.push({ label: `Option ${nextId}`, value: `option${nextId}` })
  updateProperty('options', options)
}

const removeOption = (index) => {
  const options = [...(props.element.options || [])]
  options.splice(index, 1)
  updateProperty('options', options)
}

const updateOption = (index, key, value) => {
  const options = [...(props.element.options || [])]
  options[index] = { ...options[index], [key]: value }
  updateProperty('options', options)
}
</script>

<template>
  <aside class="w-full bg-white border-l border-gray-200 overflow-y-auto h-full flex flex-col">
    <div class="p-4 border-b border-gray-100 bg-gray-50">
      <h2 class="text-lg font-bold text-gray-800">Field Properties</h2>
      <p class="text-xs text-gray-500">Customize your field</p>
    </div>

    <div v-if="element" class="p-6 space-y-6">
      <!-- Basic Info -->
      <div class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1"
            >Field Label</label
          >
          <input
            type="text"
            :value="element.label"
            @input="updateProperty('label', $event.target.value)"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>

        <div v-if="element.placeholder !== undefined">
          <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1"
            >Placeholder</label
          >
          <input
            type="text"
            :value="element.placeholder"
            @input="updateProperty('placeholder', $event.target.value)"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>

        <div v-if="element.type === 'currency'">
          <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1"
            >Currency Symbol</label
          >
          <input
            type="text"
            :value="element.currencySymbol"
            @input="updateProperty('currencySymbol', $event.target.value)"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>
      </div>

      <!-- Options Editor (for select, radio, checkbox) -->
      <div
        v-if="['dropdown', 'radio', 'checkbox', 'multiple-choice'].includes(element.type)"
        class="space-y-4"
      >
        <div class="flex items-center justify-between">
          <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider"
            >Options</label
          >
          <button
            @click="addOption"
            class="flex items-center text-blue-600 text-xs font-semibold hover:underline"
          >
            <PlusCircle class="w-3 h-3 mr-1" /> Add Option
          </button>
        </div>
        <div class="space-y-2">
          <div
            v-for="(option, index) in element.options"
            :key="index"
            class="flex items-center space-x-2"
          >
            <input
              type="text"
              :value="option.label"
              @input="updateOption(index, 'label', $event.target.value)"
              class="flex-1 px-3 py-1 border border-gray-300 rounded-md text-sm"
            />
            <button
              @click="removeOption(index)"
              class="text-gray-400 hover:text-red-500 transition-colors"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <!-- File properties -->
      <div v-if="['file', 'image'].includes(element.type)">
        <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1"
          >Max File Size (MB)</label
        >
        <input
          type="number"
          :value="element.maxFileSize"
          @input="updateProperty('maxFileSize', Number($event.target.value))"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
        />
      </div>

      <!-- Validation -->
      <div class="pt-4 border-t border-gray-100">
        <label class="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            :checked="element.required"
            @change="updateProperty('required', $event.target.checked)"
            class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span class="text-sm font-medium text-gray-700">Required Field</span>
        </label>
      </div>

      <!-- Meta Info -->
      <div class="pt-6 border-t border-gray-100 opacity-50">
        <div class="text-[10px] text-gray-500 font-mono">
          <div>TYPE: {{ element.type.toUpperCase() }}</div>
          <div>ID: {{ element.id }}</div>
        </div>
      </div>
    </div>

    <div v-else class="flex-1 flex flex-col items-center justify-center p-8 text-center">
      <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
        <Settings class="w-8 h-8 text-gray-300" />
      </div>
      <p class="text-sm text-gray-500">Select a field to customize its properties</p>
    </div>
  </aside>
</template>
