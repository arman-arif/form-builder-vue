<script setup>
import draggable from 'vuedraggable'
import {
  Type,
  AlignLeft,
  Hash,
  Mail,
  Phone,
  DollarSign,
  ChevronDown,
  CircleDot,
  CheckSquare,
  ListChecks,
  Calendar,
  Upload,
  Image as ImageIcon,
} from 'lucide-vue-next'

defineProps({
  elements: {
    type: Array,
    required: true,
  },
  clone: {
    type: Function,
    required: true,
  },
})

const getIcon = (type) => {
  switch (type) {
    case 'text':
      return Type
    case 'textarea':
      return AlignLeft
    case 'number':
      return Hash
    case 'email':
      return Mail
    case 'phone':
      return Phone
    case 'currency':
      return DollarSign
    case 'dropdown':
      return ChevronDown
    case 'radio':
      return CircleDot
    case 'checkbox':
      return CheckSquare
    case 'multiple-choice':
      return ListChecks
    case 'date':
      return Calendar
    case 'file':
      return Upload
    case 'image':
      return ImageIcon
    default:
      return Type
  }
}
</script>

<template>
  <aside class="w-72 bg-white border-r border-gray-200 overflow-y-auto h-full flex flex-col">
    <div class="p-4 border-b border-gray-100 bg-gray-50">
      <h2 class="text-lg font-bold text-gray-800">Fields</h2>
      <p class="text-xs text-gray-500">Drag fields to the canvas</p>
    </div>
    <div class="p-4 flex-1">
      <draggable
        class="grid grid-cols-1 gap-2"
        :list="elements"
        :group="{ name: 'form-elements', pull: 'clone', put: false }"
        :sort="false"
        :clone="clone"
        item-key="type"
      >
        <template #item="{ element }">
          <div
            class="flex items-center p-3 bg-white border border-gray-200 rounded-lg shadow-sm cursor-grab hover:border-blue-400 hover:bg-blue-50 transition-all group"
          >
            <div
              class="w-8 h-8 flex items-center justify-center bg-gray-100 rounded mr-3 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors"
            >
              <component :is="getIcon(element.type)" class="w-4 h-4" />
            </div>
            <span class="text-sm font-medium text-gray-700">{{ element.label }}</span>
          </div>
        </template>
      </draggable>
    </div>
  </aside>
</template>
