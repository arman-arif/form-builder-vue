<script setup>
import { ref } from 'vue'
import draggable from 'vuedraggable'
import FormElementWrapper from './FormElementWrapper.vue'
import { Plus } from 'lucide-vue-next'

defineProps({
  elements: {
    type: Array,
    required: true,
  },
  title: {
    type: String,
    default: 'Untitled Form',
  },
  selectedId: {
    type: [String, Number, null],
    default: null,
  },
  isDragging: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['update:elements', 'update:title', 'update:isDragging', 'select', 'remove'])

const isOver = ref(false)
let dragCounter = 0

const handleDragEnter = () => {
  dragCounter++
  if (dragCounter > 0) {
    isOver.value = true
  }
}

const handleDragLeave = () => {
  dragCounter--
  if (dragCounter <= 0) {
    isOver.value = false
    dragCounter = 0
  }
}

const handleDrop = () => {
  isOver.value = false
  dragCounter = 0
}
</script>

<template>
  <main
    class="flex-grow-1 bg-light overflow-auto h-100 p-4 d-flex justify-content-center"
  >
    <div class="w-100" style="max-width: 800px">
      <div class="bg-white rounded-4 shadow-sm border">
        <div class="p-4 border-bottom">
          <input
            type="text"
            :value="title"
            @input="$emit('update:title', $event.target.value)"
            class="h3 fw-bold text-dark mb-1 border-0 w-100 title-input p-0"
            placeholder="Form Title"
          />
          <p class="small text-muted mb-0">
            Drag fields or click them in the toolbox to build your form
          </p>
        </div>

        <draggable
          :list="elements"
          group="form-elements"
          item-key="id"
          class="p-4 position-relative z-1"
          ghost-class="ghost"
          @change="$emit('update:elements', elements)"
          @start="$emit('update:isDragging', true)"
          @end="
            () => {
              $emit('update:isDragging', false)
              handleDrop()
            }
          "
          @dragenter.prevent="handleDragEnter"
          @dragover.prevent
          @dragleave="handleDragLeave"
        >
          <template #item="{ element }">
            <FormElementWrapper
              :element="element"
              :selected="element.id === selectedId"
              @select="$emit('select', $event)"
              @remove="$emit('remove', $event)"
            />
          </template>
          <template #footer>
            <div
              v-if="elements.length === 0 && !isOver"
              class="d-flex flex-column align-items-center justify-content-center border border-2 border-dashed rounded-4 text-muted pointer-events-none z-0 position-relative"
              style="height: 256px; border-style: dashed !important;"
            >
              <Plus class="text-muted mb-2" style="width: 48px; height: 48px" />
              <p class="mb-0">Drag or click a field to get started</p>
            </div>
          </template>
        </draggable>
      </div>
    </div>
  </main>
</template>

<style scoped>
.ghost {
  opacity: 0.5;
  background: #e7f1ff;
  border: 2px dashed #0d6efd !important;
}

.title-input:focus {
  outline: none;
  box-shadow: none;
}

.title-input::placeholder {
  color: #dee2e6;
}

.pointer-events-none {
  pointer-events: none;
}
</style>
