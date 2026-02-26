<script setup>
import { ref, watch } from 'vue'
import FormToolbox from './components/form-builder/FormToolbox.vue'
import FormCanvas from './components/form-builder/FormCanvas.vue'
import PropertiesPanel from './components/form-builder/PropertiesPanel.vue'
import { useFormBuilder } from './composables/useFormBuilder'
import { FileText, Eye, EyeOff, Save, Upload, Image as ImageIcon, X } from 'lucide-vue-next'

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
  <div class="vh-100 d-flex flex-column bg-light text-dark overflow-hidden">
    <!-- Top Navigation Bar -->
    <header
      class="bg-white border-bottom px-4 d-flex align-items-center justify-content-between z-1"
      style="height: 64px"
    >
      <div class="d-flex align-items-center gap-2">
        <div
          class="bg-primary rounded d-flex align-items-center justify-content-center"
          style="width: 32px; height: 32px"
        >
          <FileText class="text-white" style="width: 20px; height: 20px" />
        </div>
        <h1 class="h4 mb-0 fw-bold">FormBuilder</h1>
      </div>

      <div class="d-flex align-items-center gap-3">
        <button
          @click="isPreviewMode = !isPreviewMode"
          class="btn d-flex align-items-center"
          :class="isPreviewMode ? 'btn-primary' : 'btn-outline-secondary'"
        >
          <component :is="isPreviewMode ? EyeOff : Eye" class="me-2" style="width: 16px; height: 16px" />
          {{ isPreviewMode ? 'Back to Editor' : 'Preview Form' }}
        </button>
        <button v-if="!isPreviewMode" class="btn btn-success d-flex align-items-center shadow-sm">
          <Save class="me-2" style="width: 16px; height: 16px" />
          Save Form
        </button>
      </div>
    </header>

    <!-- Main Content Area -->
    <div class="flex-grow-1 d-flex overflow-hidden position-relative">
      <!-- Toolbox (Left) -->
      <FormToolbox v-if="!isPreviewMode" :elements="toolboxElements" :clone="createClone" />

      <!-- Canvas (Middle) -->
      <div class="flex-grow-1 overflow-hidden">
        <FormCanvas
          v-if="!isPreviewMode"
          :elements="formElements"
          :selectedId="selectedElementId"
          @select="selectElement"
          @remove="removeElement"
          @update:elements="formElements = $event"
        />

        <!-- Preview Mode View -->
        <div v-else class="h-100 overflow-auto p-5 bg-light d-flex justify-content-center">
          <div class="w-100 shadow bg-white rounded-4 p-5" style="max-width: 800px">
            <h2 class="h1 fw-bold mb-4 border-bottom pb-3">Untitled Form</h2>
            <form @submit.prevent class="d-flex flex-column gap-4">
              <div v-for="element in formElements" :key="element.id">
                <label class="form-label fw-bold">
                  {{ element.label }}
                  <span v-if="element.required" class="text-danger">*</span>
                </label>

                <!-- Render Inputs based on type -->
                <div v-if="['text', 'email', 'phone', 'number', 'date'].includes(element.type)">
                  <input
                    :type="element.type === 'phone' ? 'tel' : element.type"
                    :placeholder="element.placeholder"
                    class="form-control form-control-lg"
                  />
                </div>

                <div v-else-if="element.type === 'currency'" class="input-group input-group-lg">
                  <span class="input-group-text">
                    {{ element.currencySymbol || '$' }}
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    :placeholder="element.placeholder"
                    class="form-control"
                  />
                </div>

                <div v-else-if="element.type === 'textarea'">
                  <textarea
                    :placeholder="element.placeholder"
                    rows="4"
                    class="form-control form-control-lg"
                  ></textarea>
                </div>

                <div v-else-if="element.type === 'dropdown'">
                  <select class="form-select form-select-lg">
                    <option value="" disabled selected>
                      {{ element.placeholder || 'Select an option' }}
                    </option>
                    <option v-for="opt in element.options" :key="opt.value" :value="opt.value">
                      {{ opt.label }}
                    </option>
                  </select>
                </div>

                <div v-else-if="element.type === 'radio'" class="mt-2">
                  <div v-for="opt in element.options" :key="opt.value" class="form-check">
                    <input
                      type="radio"
                      :id="element.id + opt.value"
                      :name="element.id"
                      class="form-check-input"
                    />
                    <label :for="element.id + opt.value" class="form-check-label">
                      {{ opt.label }}
                    </label>
                  </div>
                </div>

                <div
                  v-else-if="['checkbox', 'multiple-choice'].includes(element.type)"
                  class="mt-2"
                >
                  <div v-for="opt in element.options" :key="opt.value" class="form-check">
                    <input type="checkbox" :id="element.id + opt.value" class="form-check-input" />
                    <label :for="element.id + opt.value" class="form-check-label">
                      {{ opt.label }}
                    </label>
                  </div>
                </div>

                <div v-else-if="element.type === 'file' || element.type === 'image'">
                  <div
                    class="w-100 border border-2 border-dashed rounded-4 p-5 d-flex flex-column align-items-center justify-content-center bg-light cursor-pointer"
                    style="border-style: dashed !important"
                  >
                    <component
                      :is="element.type === 'image' ? ImageIcon : Upload"
                      class="text-secondary mb-3"
                      style="width: 40px; height: 40px"
                    />
                    <p class="small text-secondary mb-1">
                      {{ element.placeholder || 'Click to upload or drag and drop' }}
                    </p>
                    <p class="extra-small text-muted">
                      Max file size: {{ element.maxFileSize }}MB
                    </p>
                  </div>
                </div>
              </div>

              <div v-if="formElements.length > 0" class="pt-4">
                <button type="submit" class="btn btn-primary btn-lg w-100 fw-bold shadow">
                  Submit Form
                </button>
              </div>
              <div v-else class="text-center py-5 text-muted fst-italic">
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
          class="position-absolute top-0 end-0 h-100 bg-white shadow-lg border-start z-3 d-flex flex-column"
          style="width: 384px"
        >
          <div
            class="d-flex align-items-center justify-content-between px-4 border-bottom bg-light"
            style="height: 64px"
          >
            <h2 class="h6 fw-bold mb-0">Field Settings</h2>
            <button @click="closeProperties" class="btn btn-link p-2 text-secondary">
              <X style="width: 20px; height: 20px" />
            </button>
          </div>
          <div class="flex-grow-1 overflow-auto">
            <PropertiesPanel :element="selectedElement" @update="handleUpdateElement" />
          </div>
        </div>
      </transition>

      <!-- Backdrop for Off-canvas -->
      <transition name="fade">
        <div
          v-if="!isPreviewMode && isPropertiesOpen"
          @click="closeProperties"
          class="position-absolute inset-0 bg-dark bg-opacity-25 z-2"
          style="backdrop-filter: blur(2px); top: 0; left: 0; right: 0; bottom: 0"
        ></div>
      </transition>
    </div>
  </div>
</template>

<style>
/* Remove Tailwind directives */

body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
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

.cursor-pointer {
  cursor: pointer;
}

.extra-small {
  font-size: 0.75rem;
}
</style>
