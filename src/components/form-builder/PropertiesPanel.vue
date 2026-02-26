<script setup>
import { Settings, X, PlusCircle } from 'lucide-vue-next'

const props = defineProps({
  element: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['update'])

const updateProperty = (key, value) => {
  emit('update', { ...props.element, [key]: value })
}

const addOption = () => {
  const options = [...(props.element.options || [])]
  const nextId = options.length + 1
  options.push({ label: `Option ${nextId}`, value: `option${nextId}` })
  updateProperty('options', options)
}

const removeOption = (index) => {
  const options = [...(props.element.options || [])]
  options.splice(index, 1)
  updateProperty('options', options)
}

const updateOption = (index, key, value) => {
  const options = [...(props.element.options || [])]
  options[index] = { ...options[index], [key]: value }
  updateProperty('options', options)
}
</script>

<template>
  <aside class="w-100 bg-white overflow-auto h-100 d-flex flex-column">
    <!-- Properties header is already in App.vue, but keeping this if needed for standalone -->
    <div v-if="element" class="p-4 d-flex flex-column gap-4">
      <!-- Basic Info -->
      <div class="d-flex flex-column gap-3">
        <div>
          <label class="d-block extra-small fw-bold text-uppercase text-secondary tracking-wider mb-1"
            >Field Label</label
          >
          <input
            type="text"
            :value="element.label"
            @input="updateProperty('label', $event.target.value)"
            class="form-control form-control-sm"
          />
        </div>

        <div v-if="element.type === 'paragraph'">
          <label class="d-block extra-small fw-bold text-uppercase text-secondary tracking-wider mb-1"
            >Content</label
          >
          <textarea
            :value="element.content"
            @input="updateProperty('content', $event.target.value)"
            class="form-control form-control-sm"
            rows="5"
          ></textarea>
        </div>

        <div v-if="element.placeholder !== undefined">
          <label class="d-block extra-small fw-bold text-uppercase text-secondary tracking-wider mb-1"
            >Placeholder</label
          >
          <input
            type="text"
            :value="element.placeholder"
            @input="updateProperty('placeholder', $event.target.value)"
            class="form-control form-control-sm"
          />
        </div>

        <div v-if="element.type === 'currency'">
          <label class="d-block extra-small fw-bold text-uppercase text-secondary tracking-wider mb-1"
            >Currency Symbol</label
          >
          <input
            type="text"
            :value="element.currencySymbol"
            @input="updateProperty('currencySymbol', $event.target.value)"
            class="form-control form-control-sm"
          />
        </div>
      </div>

      <!-- Options Editor (for select, radio, checkbox) -->
      <div
        v-if="['dropdown', 'radio', 'checkbox', 'multiple-choice'].includes(element.type)"
        class="d-flex flex-column gap-3"
      >
        <div class="d-flex align-items-center justify-content-between">
          <label class="d-block extra-small fw-bold text-uppercase text-secondary tracking-wider mb-0"
            >Options</label
          >
          <button
            @click="addOption"
            class="btn btn-link btn-sm text-decoration-none p-0 d-flex align-items-center extra-small fw-bold"
          >
            <PlusCircle style="width: 12px; height: 12px" class="me-1" /> Add Option
          </button>
        </div>
        <div class="d-flex flex-column gap-2">
          <div
            v-for="(option, index) in element.options"
            :key="index"
            class="d-flex align-items-center gap-2"
          >
            <input
              type="text"
              :value="option.label"
              @input="updateOption(index, 'label', $event.target.value)"
              class="form-control form-control-sm"
            />
            <button
              @click="removeOption(index)"
              class="btn btn-link btn-sm text-secondary p-0"
            >
              <X style="width: 16px; height: 16px" />
            </button>
          </div>
        </div>
      </div>

      <!-- File properties -->
      <div v-if="['file', 'image'].includes(element.type)">
        <label class="d-block extra-small fw-bold text-uppercase text-secondary tracking-wider mb-1"
          >Max File Size (MB)</label
        >
        <input
          type="number"
          :value="element.maxFileSize"
          @input="updateProperty('maxFileSize', Number($event.target.value))"
          class="form-control form-control-sm"
        />
      </div>

      <!-- Validation -->
      <div class="pt-3 border-top">
        <div class="form-check">
          <input
            type="checkbox"
            :checked="element.required"
            @change="updateProperty('required', $event.target.checked)"
            id="required-checkbox"
            class="form-check-input"
          />
          <label class="form-check-label small fw-bold text-dark" for="required-checkbox">
            Required Field
          </label>
        </div>
      </div>

      <!-- Meta Info -->
      <div class="pt-4 border-top opacity-50">
        <div class="font-monospace text-muted" style="font-size: 10px">
          <div>TYPE: {{ element.type.toUpperCase() }}</div>
          <div>ID: {{ element.id }}</div>
        </div>
      </div>
    </div>

    <div v-else class="flex-grow-1 d-flex flex-column align-items-center justify-content-center p-4 text-center">
      <div
        class="bg-light rounded-circle d-flex align-items-center justify-content-center mb-3"
        style="width: 64px; height: 64px"
      >
        <Settings class="text-secondary opacity-25" style="width: 32px; height: 32px" />
      </div>
      <p class="small text-muted">Select a field to customize its properties</p>
    </div>
  </aside>
</template>

<style scoped>
.extra-small {
  font-size: 0.75rem;
}

.cursor-pointer {
  cursor: pointer;
}
</style>
