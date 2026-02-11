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
  <main class="flex-1 bg-gray-50 overflow-y-auto h-full p-8 flex justify-center">
    <div class="w-full max-w-3xl">
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 min-h-[calc(100vh-8rem)]">
        <div class="p-6 border-b border-gray-100">
          <h1 class="text-2xl font-bold text-gray-800">Untitled Form</h1>
          <p class="text-sm text-gray-500">Drag and drop elements to build your form</p>
        </div>

        <draggable
          :list="elements"
          group="form-elements"
          item-key="id"
          class="p-6 min-h-[400px]"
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
              class="h-64 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl text-gray-400"
            >
              <Plus class="w-12 h-12 mb-2 text-gray-300" />
              <p>Drag your first field here</p>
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
  background: #ebf8ff;
  border: 2px dashed #4299e1;
}
</style>
