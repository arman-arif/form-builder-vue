<script setup>
import { ref, watch, computed } from 'vue'
import FormToolbox from './components/form-builder/FormToolbox.vue'
import FormCanvas from './components/form-builder/FormCanvas.vue'
import PropertiesPanel from './components/form-builder/PropertiesPanel.vue'
import { useFormBuilder } from './composables/useFormBuilder'
import { FileText, Eye, Save, Upload, Image as ImageIcon, X, Copy, Check } from 'lucide-vue-next'

const {
  formElements,
  selectedElementId,
  selectedElement,
  formTitle,
  isDragging,
  toolboxElements,
  createClone,
  selectElement,
  removeElement,
  updateElement,
  addElement,
} = useFormBuilder()

const isPreviewModalOpen = ref(false)
const isPropertiesOpen = ref(false)
const isJsonModalOpen = ref(false)
const isCopied = ref(false)

const formJson = computed(() => {
  return JSON.stringify(
    {
      title: formTitle.value,
      updatedAt: new Date().toISOString(),
      elements: formElements.value,
    },
    null,
    2
  )
})

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(formJson.value)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy: ', err)
  }
}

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
      class="bg-white border-bottom px-4 py-2 d-flex align-items-center justify-content-between z-1"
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
          @click="isPreviewModalOpen = true"
          class="btn btn-outline-secondary d-flex align-items-center"
        >
          <Eye class="me-2" style="width: 16px; height: 16px" />
          Preview Form
        </button>
        <button
          @click="isJsonModalOpen = true"
          class="btn btn-success d-flex align-items-center shadow-sm"
        >
          <Save class="me-2" style="width: 16px; height: 16px" />
          Save Form
        </button>
      </div>
    </header>

    <!-- Main Content Area -->
    <div class="flex-grow-1 d-flex overflow-hidden position-relative">
      <!-- Toolbox (Left) -->
      <FormToolbox
        :elements="toolboxElements"
        :clone="createClone"
        v-model:isDragging="isDragging"
        @add="addElement"
      />

      <!-- Canvas (Middle) -->
      <div class="flex-grow-1 overflow-hidden">
        <FormCanvas
          v-model:title="formTitle"
          :elements="formElements"
          v-model:isDragging="isDragging"
          :selectedId="selectedElementId"
          @select="selectElement"
          @remove="removeElement"
          @update:elements="formElements = $event"
        />
      </div>

      <!-- Off-canvas Properties Panel -->
      <transition name="slide">
        <div
          v-if="isPropertiesOpen"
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
          v-if="isPropertiesOpen"
          @click="closeProperties"
          class="position-absolute inset-0 bg-dark bg-opacity-25 z-2"
          style="backdrop-filter: blur(2px); top: 0; left: 0; right: 0; bottom: 0"
        ></div>
      </transition>
    </div>

    <!-- JSON Representation Modal -->
    <transition name="fade">
      <div
        v-if="isJsonModalOpen"
        class="position-fixed inset-0 z-5 d-flex align-items-center justify-content-center p-4"
        style="top: 0; left: 0; right: 0; bottom: 0"
      >
        <div
          @click="isJsonModalOpen = false"
          class="position-absolute inset-0 bg-dark bg-opacity-50"
          style="top: 0; left: 0; right: 0; bottom: 0"
        ></div>
        <div
          class="bg-white rounded-4 shadow-lg overflow-hidden position-relative z-1 d-flex flex-column"
          style="width: 100%; max-width: 640px; max-height: 80vh"
        >
          <div class="p-4 border-bottom d-flex align-items-center justify-content-between bg-light">
            <h3 class="h5 fw-bold mb-0">Form JSON Representation</h3>
            <button @click="isJsonModalOpen = false" class="btn btn-link p-2 text-secondary">
              <X style="width: 20px; height: 20px" />
            </button>
          </div>
          <div class="p-4 flex-grow-1 overflow-auto bg-dark">
            <pre class="text-success small mb-0 font-monospace">{{ formJson }}</pre>
          </div>
          <div class="p-4 border-top bg-light d-flex justify-content-end gap-2">
            <button @click="copyToClipboard" class="btn btn-outline-primary d-flex align-items-center">
              <component :is="isCopied ? Check : Copy" class="me-2" style="width: 16px; height: 16px" />
              {{ isCopied ? 'Copied!' : 'Copy to Clipboard' }}
            </button>
            <button @click="isJsonModalOpen = false" class="btn btn-primary">Close</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Form Preview Modal -->
    <transition name="fade">
      <div
        v-if="isPreviewModalOpen"
        class="position-fixed inset-0 z-5 d-flex align-items-center justify-content-center p-3 p-md-4"
        style="top: 0; left: 0; right: 0; bottom: 0"
      >
        <div
          @click="isPreviewModalOpen = false"
          class="position-absolute inset-0 bg-dark bg-opacity-50"
          style="top: 0; left: 0; right: 0; bottom: 0; backdrop-filter: blur(4px)"
        ></div>
        <div
          class="bg-light rounded-4 shadow-lg overflow-hidden position-relative z-1 d-flex flex-column"
          style="width: 100%; max-width: 900px; max-height: 90vh"
        >
          <div class="p-4 border-bottom d-flex align-items-center justify-content-between bg-white">
            <h3 class="h5 fw-bold mb-0">Form Preview</h3>
            <button @click="isPreviewModalOpen = false" class="btn btn-link p-2 text-secondary">
              <X style="width: 20px; height: 20px" />
            </button>
          </div>

          <div class="flex-grow-1 overflow-auto p-4 p-md-5">
            <div class="bg-white shadow-sm rounded-4 p-4 p-md-5 mx-auto" style="max-width: 800px">
              <h2 class="h1 fw-bold mb-4 border-bottom pb-3 text-break">{{ formTitle }}</h2>
              <form @submit.prevent class="d-flex flex-column gap-4">
                <div v-for="element in formElements" :key="element.id">
                  <label class="form-label fw-bold text-break">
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
                      <label :for="element.id + opt.value" class="form-check-label text-break">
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
                      <label :for="element.id + opt.value" class="form-check-label text-break">
                        {{ opt.label }}
                      </label>
                    </div>
                  </div>

                  <div v-else-if="element.type === 'file' || element.type === 'image'">
                    <div
                      class="w-100 border border-2 border-dashed rounded-4 p-4 p-md-5 d-flex flex-column align-items-center justify-content-center bg-light cursor-pointer"
                      style="border-style: dashed !important"
                    >
                      <component
                        :is="element.type === 'image' ? ImageIcon : Upload"
                        class="text-secondary mb-3"
                        style="width: 40px; height: 40px"
                      />
                      <p class="small text-secondary mb-1 text-center text-break">
                        {{ element.placeholder || 'Click to upload or drag and drop' }}
                      </p>
                      <p class="extra-small text-muted">
                        Max file size: {{ element.maxFileSize }}MB
                      </p>
                    </div>
                  </div>

                  <div v-else-if="element.type === 'paragraph'">
                    <div class="text-secondary whitespace-pre-wrap lead text-break">
                      {{ element.content }}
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

          <div class="p-4 border-top bg-white d-flex justify-content-end">
            <button @click="isPreviewModalOpen = false" class="btn btn-primary px-4">Done</button>
          </div>
        </div>
      </div>
    </transition>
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

.whitespace-pre-wrap {
  white-space: pre-wrap;
  overflow-wrap: break-word;
  word-break: break-word;
}

.z-5 {
  z-index: 1050;
}

.text-break {
  word-wrap: break-word !important;
  word-break: break-word !important;
}
</style>
