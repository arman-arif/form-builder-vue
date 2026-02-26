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
    class="position-relative rounded-3 p-3 transition-all cursor-pointer mb-3 border border-2 element-wrapper"
    :class="[
      selected
        ? 'border-primary bg-primary bg-opacity-10 shadow-sm selected'
        : 'border-transparent bg-white shadow-sm',
    ]"
    @click.stop="$emit('select', element.id)"
  >
    <!-- Label and Required asterisk -->
    <div class="d-flex align-items-center mb-2">
      <label class="d-block small fw-bold text-dark mb-0">
        {{ element.label }}
        <span v-if="element.required" class="text-danger ms-1">*</span>
      </label>
    </div>

    <!-- Element Input Preview -->
    <div class="pe-none">
      <template v-if="['text', 'email', 'phone', 'number', 'currency', 'date'].includes(element.type)">
        <div class="input-group input-group-sm">
          <span v-if="element.type === 'currency'" class="input-group-text bg-light text-muted">
            {{ element.currencySymbol || '$' }}
          </span>
          <input
            type="text"
            :placeholder="element.placeholder"
            class="form-control bg-light text-muted"
          />
        </div>
      </template>

      <template v-else-if="element.type === 'textarea'">
        <textarea
          :placeholder="element.placeholder"
          rows="3"
          class="form-control form-control-sm bg-light text-muted"
        ></textarea>
      </template>

      <template v-else-if="element.type === 'dropdown'">
        <select class="form-select form-select-sm bg-light text-muted">
          <option>{{ element.placeholder || 'Select an option' }}</option>
          <option v-for="opt in element.options" :key="opt.value">{{ opt.label }}</option>
        </select>
      </template>

      <template v-else-if="['radio', 'checkbox', 'multiple-choice'].includes(element.type)">
        <div class="d-flex flex-column gap-1">
          <div
            v-for="opt in element.options"
            :key="opt.value"
            class="d-flex align-items-center small text-muted"
          >
            <div
              :class="[
                'border me-2 flex-shrink-0 bg-light',
                element.type === 'radio' ? 'rounded-circle' : 'rounded-1',
              ]"
              style="width: 14px; height: 14px"
            ></div>
            {{ opt.label }}
          </div>
        </div>
      </template>

      <template v-else-if="element.type === 'file' || element.type === 'image'">
        <div
          class="w-100 border border-2 border-dashed rounded p-3 d-flex flex-column align-items-center justify-content-center bg-light"
          style="border-style: dashed !important"
        >
          <component
            :is="element.type === 'image' ? ImageIcon : Upload"
            class="text-muted mb-1"
            style="width: 24px; height: 24px"
          />
          <span class="extra-small text-muted">{{ element.placeholder || 'Click or drag to upload' }}</span>
        </div>
      </template>

      <template v-else-if="element.type === 'paragraph'">
        <div class="small text-muted whitespace-pre-wrap">
          {{ element.content }}
        </div>
      </template>
    </div>

    <!-- Actions (only visible on hover or if selected) -->
    <div
      class="position-absolute top-0 end-0 mt-n2 me-2 d-flex gap-1 action-buttons transition-all"
      :class="{ 'opacity-100': selected }"
    >
      <button
        class="btn btn-danger btn-sm p-1 d-flex align-items-center justify-content-center shadow-sm"
        style="width: 28px; height: 28px"
        @click.stop="$emit('remove', element.id)"
      >
        <Trash2 style="width: 14px; height: 14px" />
      </button>
    </div>

    <!-- Drag Handle (visual cue) -->
    <div class="position-absolute start-0 top-50 translate-middle-y ms-n3 drag-handle transition-all">
      <div class="cursor-move p-1 bg-white border rounded shadow-sm d-flex align-items-center justify-content-center" style="width: 24px; height: 32px">
        <GripVertical class="text-muted" style="width: 16px; height: 16px" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.element-wrapper {
  transition: all 0.2s ease;
}

.element-wrapper:not(.selected):hover {
  border-color: #dee2e6 !important;
  background-color: #f8f9fa !important;
}

.action-buttons, .drag-handle {
  opacity: 0;
}

.element-wrapper:hover .action-buttons,
.element-wrapper:hover .drag-handle,
.element-wrapper.selected .action-buttons {
  opacity: 1;
}

.mt-n2 {
  margin-top: -0.75rem !important;
}

.ms-n3 {
  margin-left: -0.75rem !important;
}

.cursor-move {
  cursor: move;
}

.extra-small {
  font-size: 0.75rem;
}

.whitespace-pre-wrap {
  white-space: pre-wrap;
  overflow-wrap: break-word;
  word-break: break-word;
}

.pe-none {
  pointer-events: none;
}
</style>
