<script setup>
import { Eye, EyeOff, FileText, Image as ImageIcon, Save, Upload, X } from 'lucide-vue-next'
import { ref, watch } from 'vue'
import FormCanvas from './components/form-builder/FormCanvas.vue'
import FormToolbox from './components/form-builder/FormToolbox.vue'
import PropertiesPanel from './components/form-builder/PropertiesPanel.vue'
import { useFormBuilder } from './composables/useFormBuilder'

const {
  formElements,
  selectedElementId,
  selectedElement,
  toolboxElements,
  createClone,
  selectElement,
  removeElement,
  updateElement,
} = useFormBuilder()

const isPreviewMode = ref(false)
const isPropertiesOpen = ref(false)

// Open properties when an element is selected
watch(selectedElementId, (newId) => {
  if (newId) {
    isPropertiesOpen.value = true
  }
})

const closeProperties = () => {
  isPropertiesOpen.value = false
  // Optionally deselect the element when closing the panel
  // selectElement(null)
}

const handleUpdateElement = (updatedElement) => {
  updateElement(updatedElement.id, updatedElement)
}
</script>

<template>
  <div class="h-screen flex flex-col bg-gray-50 text-gray-900 overflow-hidden font-sans">
    <!-- Top Navigation Bar -->
    <header
      class="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between z-10"
    >
      <div class="flex items-center space-x-3">
        <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <FileText class="w-5 h-5 text-white" />
        </div>
        <h1 class="text-xl font-bold tracking-tight">FormBuilder</h1>
      </div>

      <div class="flex items-center space-x-4">
        <button
          @click="isPreviewMode = !isPreviewMode"
          class="flex items-center px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="
            isPreviewMode
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
          "
        >
          <component :is="isPreviewMode ? EyeOff : Eye" class="w-4 h-4 mr-2" />
          {{ isPreviewMode ? 'Back to Editor' : 'Preview Form' }}
        </button>
        <button
          v-if="!isPreviewMode"
          class="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors shadow-sm"
        >
          <Save class="w-4 h-4 mr-2" />
          Save Form
        </button>
      </div>
    </header>

    <!-- Main Content Area -->
    <div class="flex-1 flex overflow-hidden relative">
      <!-- Toolbox (Left) -->
      <FormToolbox v-if="!isPreviewMode" :elements="toolboxElements" :clone="createClone" />

      <!-- Canvas (Middle) -->
      <div class="flex-1 overflow-hidden">
        <FormCanvas
          v-if="!isPreviewMode"
          :elements="formElements"
          :selectedId="selectedElementId"
          @select="selectElement"
          @remove="removeElement"
          @update:elements="formElements = $event"
        />

        <!-- Preview Mode View -->
        <div v-else class="h-full overflow-y-auto p-12 bg-gray-100 flex justify-center">
          <div class="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-10 h-max">
            <h2 class="text-3xl font-bold mb-8 border-b pb-6">Untitled Form</h2>
            <form @submit.prevent class="space-y-8">
              <div v-for="element in formElements" :key="element.id" class="space-y-2">
                <label class="block text-sm font-bold text-gray-700">
                  {{ element.label }}
                  <span v-if="element.required" class="text-red-500">*</span>
                </label>

                <!-- Render Inputs based on type -->
                <div v-if="['text', 'email', 'phone', 'number', 'date'].includes(element.type)">
                  <input
                    :type="element.type === 'phone' ? 'tel' : element.type"
                    :placeholder="element.placeholder"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div v-else-if="element.type === 'currency'" class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                    {{ element.currencySymbol || '$' }}
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    :placeholder="element.placeholder"
                    class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div v-else-if="element.type === 'textarea'">
                  <textarea
                    :placeholder="element.placeholder"
                    rows="4"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  ></textarea>
                </div>

                <div v-else-if="element.type === 'dropdown'">
                  <select
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="" disabled selected>
                      {{ element.placeholder || 'Select an option' }}
                    </option>
                    <option v-for="opt in element.options" :key="opt.value" :value="opt.value">
                      {{ opt.label }}
                    </option>
                  </select>
                </div>

                <div v-else-if="element.type === 'radio'" class="space-y-2 pt-1">
                  <div v-for="opt in element.options" :key="opt.value" class="flex items-center">
                    <input
                      type="radio"
                      :id="element.id + opt.value"
                      :name="element.id"
                      class="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <label
                      :for="element.id + opt.value"
                      class="ml-3 text-sm text-gray-600 cursor-pointer"
                    >
                      {{ opt.label }}
                    </label>
                  </div>
                </div>

                <div
                  v-else-if="['checkbox', 'multiple-choice'].includes(element.type)"
                  class="space-y-2 pt-1"
                >
                  <div v-for="opt in element.options" :key="opt.value" class="flex items-center">
                    <input
                      type="checkbox"
                      :id="element.id + opt.value"
                      class="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label
                      :for="element.id + opt.value"
                      class="ml-3 text-sm text-gray-600 cursor-pointer"
                    >
                      {{ opt.label }}
                    </label>
                  </div>
                </div>

                <div v-else-if="element.type === 'file' || element.type === 'image'">
                  <div
                    class="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <component
                      :is="element.type === 'image' ? ImageIcon : Upload"
                      class="w-10 h-10 text-gray-400 mb-3"
                    />
                    <p class="text-sm text-gray-500">
                      {{ element.placeholder || 'Click to upload or drag and drop' }}
                    </p>
                    <p class="text-xs text-gray-400 mt-1">
                      Max file size: {{ element.maxFileSize }}MB
                    </p>
                  </div>
                </div>
              </div>

              <div v-if="formElements.length > 0" class="pt-1">
                <button
                  type="submit"
                  class="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Submit Form
                </button>
              </div>
              <div v-else class="text-center py-20 text-gray-400 italic">
                No fields to display in preview.
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Off-canvas Properties Panel -->
      <transition name="slide">
        <div
          v-if="!isPreviewMode && isPropertiesOpen"
          class="absolute inset-y-0 right-0 w-96 bg-white shadow-2xl border-l border-gray-200 z-50 flex flex-col"
        >
          <div
            class="h-16 flex items-center justify-between px-6 border-b border-gray-100 bg-gray-50"
          >
            <h2 class="font-bold text-gray-800">Field Settings</h2>
            <button
              @click="closeProperties"
              class="p-2 hover:bg-gray-200 rounded-full transition-colors"
            >
              <X class="w-5 h-5 text-gray-500" />
            </button>
          </div>
          <div class="flex-1 overflow-y-auto">
            <PropertiesPanel :element="selectedElement" @update="handleUpdateElement" />
          </div>
        </div>
      </transition>

      <!-- Backdrop for Off-canvas -->
      <transition name="fade">
        <div
          v-if="!isPreviewMode && isPropertiesOpen"
          @click="closeProperties"
          class="absolute inset-0 bg-gray-900/20 backdrop-blur-sm z-40"
        ></div>
      </transition>
    </div>
  </div>
</template>

<style>
/* Global styles to ensure Tailwind works correctly */
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply antialiased;
}

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Slide Transition for Off-canvas */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease-out;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

/* Fade Transition for Backdrop */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
