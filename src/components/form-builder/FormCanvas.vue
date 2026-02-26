<script setup>
import draggable from 'vuedraggable'
import FormElementWrapper from './FormElementWrapper.vue'
import { Plus } from 'lucide-vue-next'

defineProps({
  elements: {
    type: Array,
    required: true,
  },
  selectedId: {
    type: [String, Number, null],
    default: null,
  },
})

defineEmits(['update:elements', 'select', 'remove'])
</script>

<template>
  <main class="flex-grow-1 bg-light overflow-auto h-100 p-4 d-flex justify-content-center">
    <div class="w-100" style="max-width: 800px">
      <div class="bg-white rounded-4 shadow-sm border" style="min-height: calc(100vh - 128px)">
        <div class="p-4 border-bottom">
          <h1 class="h3 fw-bold text-dark mb-1">Untitled Form</h1>
          <p class="small text-muted mb-0">Drag and drop elements to build your form</p>
        </div>

        <draggable
          :list="elements"
          group="form-elements"
          item-key="id"
          class="p-4"
          style="min-height: 400px"
          ghost-class="ghost"
          @change="$emit('update:elements', elements)"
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
              v-if="elements.length === 0"
              class="d-flex flex-column align-items-center justify-content-center border border-2 border-dashed rounded-4 text-muted"
              style="height: 256px; border-style: dashed !important"
            >
              <Plus class="text-light mb-2" style="width: 48px; height: 48px" />
              <p class="mb-0">Drag your first field here</p>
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
</style>

<style scoped>
.ghost {
  opacity: 0.5;
  background: #ebf8ff;
  border: 2px dashed #4299e1;
}
</style>
