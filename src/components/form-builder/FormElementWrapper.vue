<script setup>
import { Trash2, GripVertical, Upload, Image as ImageIcon } from 'lucide-vue-next'

defineProps({
  element: {
    type: Object,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['select', 'remove'])
</script>

<template>
  <div
    class="relative group border-2 rounded-lg p-4 transition-all cursor-pointer mb-4"
    :class="[
      selected
        ? 'border-blue-500 bg-blue-50/30 ring-1 ring-blue-500 shadow-md'
        : 'border-transparent hover:border-gray-300 bg-white hover:bg-gray-50 shadow-sm',
    ]"
    @click.stop="$emit('select', element.id)"
  >
    <!-- Label and Required asterisk -->
    <div class="flex items-center mb-1">
      <label class="block text-sm font-semibold text-gray-700">
        {{ element.label }}
        <span v-if="element.required" class="text-red-500 ml-1">*</span>
      </label>
    </div>

    <!-- Element Input Preview -->
    <div class="pointer-events-none">
      <template
        v-if="
          ['text', 'email', 'phone', 'number', 'currency', 'date'].includes(element.type)
        "
      >
        <div class="relative">
          <span
            v-if="element.type === 'currency'"
            class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {{ element.currencySymbol || '$' }}
          </span>
          <input
            type="text"
            :placeholder="element.placeholder"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-400 text-sm"
            :class="{ 'pl-8': element.type === 'currency' }"
          />
        </div>
      </template>

      <template v-else-if="element.type === 'textarea'">
        <textarea
          :placeholder="element.placeholder"
          rows="3"
          class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-400 text-sm"
        ></textarea>
      </template>

      <template v-else-if="element.type === 'dropdown'">
        <select
          class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-400 text-sm appearance-none"
        >
          <option>{{ element.placeholder || 'Select an option' }}</option>
          <option v-for="opt in element.options" :key="opt.value">{{ opt.label }}</option>
        </select>
      </template>

      <template v-else-if="['radio', 'checkbox', 'multiple-choice'].includes(element.type)">
        <div class="space-y-2">
          <div
            v-for="opt in element.options"
            :key="opt.value"
            class="flex items-center text-sm text-gray-600"
          >
            <div
              :class="[
                'w-4 h-4 border border-gray-300 mr-2 flex-shrink-0',
                element.type === 'radio' ? 'rounded-full' : 'rounded',
              ]"
            ></div>
            {{ opt.label }}
          </div>
        </div>
      </template>

      <template v-else-if="element.type === 'file' || element.type === 'image'">
        <div
          class="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center bg-gray-50"
        >
          <component
            :is="element.type === 'image' ? ImageIcon : Upload"
            class="w-6 h-6 text-gray-400 mb-1"
          />
          <span class="text-xs text-gray-500">{{ element.placeholder || 'Click or drag to upload' }}</span>
        </div>
      </template>
    </div>

    <!-- Actions (only visible on hover or if selected) -->
    <div
      class="absolute -top-3 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity"
      :class="{ 'opacity-100': selected }"
    >
      <button
        class="bg-red-500 text-white p-1 rounded-md hover:bg-red-600 shadow-sm transition-colors"
        @click.stop="$emit('remove', element.id)"
      >
        <Trash2 class="w-4 h-4" />
      </button>
    </div>

    <!-- Drag Handle (visual cue) -->
    <div
      class="absolute -left-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
    >
      <div class="cursor-move p-1 bg-white border border-gray-200 rounded shadow-sm">
        <GripVertical class="w-4 h-4 text-gray-400" />
      </div>
    </div>
  </div>
</template>
