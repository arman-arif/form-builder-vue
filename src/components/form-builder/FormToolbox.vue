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
  <aside class="bg-white border-end overflow-auto h-100 d-flex flex-column" style="width: 280px">
    <div class="p-3 border-bottom bg-light">
      <h2 class="h6 fw-bold mb-0">Fields</h2>
      <p class="extra-small text-muted mb-0">Drag fields to the canvas</p>
    </div>
    <div class="p-3 flex-grow-1">
      <draggable
        class="d-flex flex-column gap-2"
        :list="elements"
        :group="{ name: 'form-elements', pull: 'clone', put: false }"
        :sort="false"
        :clone="clone"
        item-key="type"
      >
        <template #item="{ element }">
          <div
            class="d-flex align-items-center p-2 bg-white border rounded shadow-sm cursor-grab toolbox-item transition-all"
          >
            <div
              class="d-flex align-items-center justify-content-center bg-light rounded me-3 toolbox-icon"
              style="width: 32px; height: 32px"
            >
              <component :is="getIcon(element.type)" style="width: 16px; height: 16px" />
            </div>
            <span class="small fw-semibold text-dark">{{ element.label }}</span>
          </div>
        </template>
      </draggable>
    </div>
  </aside>
</template>

<style scoped>
.cursor-grab {
  cursor: grab;
}

.cursor-grab:active {
  cursor: grabbing;
}

.extra-small {
  font-size: 0.75rem;
}

.toolbox-item {
  transition: all 0.2s ease-in-out;
}

.toolbox-item:hover {
  border-color: #0d6efd !important;
  background-color: #f8f9fa !important;
}

.toolbox-item:hover .toolbox-icon {
  background-color: #e7f1ff !important;
  color: #0d6efd !important;
}
</style>
