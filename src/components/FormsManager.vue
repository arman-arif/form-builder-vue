<template>
  <div class="forms-manager">
    <div class="manager-header">
      <h2>My Forms</h2>
      <div class="header-actions">
        <button @click="handleImport" class="btn btn-primary">📥 Import Form</button>
        <button @click="$emit('newForm')" class="btn btn-primary">➕ New Form</button>
      </div>
    </div>

    <div v-if="forms.length === 0" class="empty-state">
      <p>No forms yet. Create your first form!</p>
    </div>

    <div v-else class="forms-grid">
      <div v-for="form in forms" :key="form.id" class="form-card">
        <div class="form-card-header">
          <h3>{{ form.name }}</h3>
          <span class="field-count">{{ form.fields.length }} fields</span>
        </div>
        
        <p v-if="form.description" class="form-description">{{ form.description }}</p>
        
        <div class="form-meta">
          <span>Created: {{ formatDate(form.createdAt) }}</span>
          <span>Submissions: {{ getSubmissionCount(form.id) }}</span>
        </div>
        
        <div class="form-actions">
          <button @click="$emit('editForm', form)" class="btn btn-small">✏️ Edit</button>
          <button @click="$emit('viewSubmissions', form)" class="btn btn-small">📊 Submissions</button>
          <button @click="handleExport(form)" class="btn btn-small">📤 Export</button>
          <button @click="handleDelete(form.id)" class="btn btn-small btn-danger">🗑️ Delete</button>
        </div>
      </div>
    </div>

    <input
      ref="fileInput"
      type="file"
      accept=".json"
      @change="handleFileSelect"
      style="display: none"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useFormStorage } from '../composables/useFormStorage.js'
import { useSubmissions } from '../composables/useSubmissions.js'

const emit = defineEmits(['newForm', 'editForm', 'viewSubmissions'])

const { forms, loadForms, deleteForm, exportForm, importForm } = useFormStorage()
const { loadSubmissions } = useSubmissions()

const fileInput = ref(null)

onMounted(() => {
  loadForms()
})

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString()
}

function getSubmissionCount(formId) {
  const submissions = loadSubmissions(formId)
  return submissions.length
}

function handleExport(form) {
  exportForm(form)
}

function handleDelete(formId) {
  if (confirm('Are you sure you want to delete this form? This action cannot be undone.')) {
    deleteForm(formId)
    loadForms()
  }
}

function handleImport() {
  fileInput.value.click()
}

async function handleFileSelect(event) {
  const file = event.target.files[0]
  if (!file) return
  
  try {
    const formSchema = await importForm(file)
    // Generate new ID for imported form
    formSchema.id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    formSchema.createdAt = new Date().toISOString()
    formSchema.updatedAt = new Date().toISOString()
    
    emit('editForm', formSchema)
  } catch (error) {
    alert('Failed to import form. Please make sure the file is a valid form JSON.')
  }
  
  // Reset file input
  event.target.value = ''
}
</script>

<style scoped>
.forms-manager {
  max-width: 1200px;
  margin: 0 auto;
}

.manager-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.manager-header h2 {
  margin: 0;
  font-size: 2rem;
  color: #333;
}

.header-actions {
  display: flex;
  gap: 1rem;
}

.btn {
  padding: 0.6rem 1.2rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: #646cff;
  color: white;
  border-color: #646cff;
}

.btn-primary:hover {
  background: #535bf2;
}

.btn-small {
  padding: 0.4rem 0.8rem;
  font-size: 0.85rem;
}

.btn-danger:hover {
  background: #fee;
  border-color: #e74c3c;
  color: #e74c3c;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: #999;
  font-size: 1.2rem;
}

.forms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.form-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
  transition: all 0.2s;
}

.form-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.form-card-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 0.75rem;
}

.form-card-header h3 {
  margin: 0;
  font-size: 1.25rem;
  color: #333;
  flex: 1;
}

.field-count {
  background: #f0f0f0;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  color: #666;
  white-space: nowrap;
}

.form-description {
  color: #666;
  font-size: 0.9rem;
  margin: 0 0 1rem 0;
  line-height: 1.4;
}

.form-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: #999;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f0f0f0;
}

.form-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>
