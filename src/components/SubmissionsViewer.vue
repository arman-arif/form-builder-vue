<template>
  <div class="submissions-viewer">
    <div class="viewer-header">
      <div>
        <button @click="$emit('back')" class="btn btn-back">← Back</button>
        <h2>{{ formSchema.name }} - Submissions</h2>
      </div>
      <div class="header-actions">
        <button @click="exportJSON" class="btn">📥 Export JSON</button>
        <button @click="exportCSV" class="btn">📊 Export CSV</button>
      </div>
    </div>

    <div v-if="submissions.length === 0" class="empty-state">
      <p>No submissions yet for this form.</p>
    </div>

    <div v-else class="submissions-container">
      <div class="submissions-stats">
        <div class="stat-card">
          <span class="stat-label">Total Submissions</span>
          <span class="stat-value">{{ submissions.length }}</span>
        </div>
      </div>

      <div class="submissions-table">
        <div class="table-header">
          <div class="table-cell">Submission ID</div>
          <div class="table-cell">Submitted At</div>
          <div class="table-cell">Actions</div>
        </div>
        
        <div
          v-for="submission in submissions"
          :key="submission.submissionId"
          class="table-row"
          :class="{ 'expanded': expandedSubmission === submission.submissionId }"
        >
          <div class="table-cell">{{ submission.submissionId }}</div>
          <div class="table-cell">{{ formatDate(submission.submittedAt) }}</div>
          <div class="table-cell actions">
            <button
              @click="toggleExpand(submission.submissionId)"
              class="btn btn-small"
            >
              {{ expandedSubmission === submission.submissionId ? '▼ Hide' : '▶ View' }}
            </button>
            <button
              @click="handleDeleteSubmission(submission.submissionId)"
              class="btn btn-small btn-danger"
            >
              🗑️
            </button>
          </div>
          
          <div v-if="expandedSubmission === submission.submissionId" class="submission-details">
            <div
              v-for="field in formSchema.fields"
              :key="field.id"
              class="detail-row"
            >
              <strong>{{ field.label }}:</strong>
              <span>{{ formatValue(submission.data[field.id]) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useSubmissions } from '../composables/useSubmissions.js'

const props = defineProps({
  formSchema: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['back'])

const {
  submissions,
  loadSubmissions,
  deleteSubmission,
  exportSubmissionsAsJSON,
  exportSubmissionsAsCSV
} = useSubmissions()

const expandedSubmission = ref(null)

onMounted(() => {
  loadSubmissions(props.formSchema.id)
})

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleString()
}

function formatValue(value) {
  if (Array.isArray(value)) {
    return value.join(', ')
  }
  return value || '(empty)'
}

function toggleExpand(submissionId) {
  if (expandedSubmission.value === submissionId) {
    expandedSubmission.value = null
  } else {
    expandedSubmission.value = submissionId
  }
}

function handleDeleteSubmission(submissionId) {
  if (confirm('Delete this submission?')) {
    deleteSubmission(submissionId)
  }
}

function exportJSON() {
  exportSubmissionsAsJSON(props.formSchema.id)
}

function exportCSV() {
  exportSubmissionsAsCSV(props.formSchema.id, props.formSchema)
}
</script>

<style scoped>
.submissions-viewer {
  max-width: 1200px;
  margin: 0 auto;
}

.viewer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.viewer-header h2 {
  margin: 0.5rem 0 0 0;
  font-size: 1.5rem;
  color: #333;
}

.header-actions {
  display: flex;
  gap: 0.75rem;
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
  border-color: #646cff;
  transform: translateY(-1px);
}

.btn-back {
  background: #f0f0f0;
  margin-bottom: 0.5rem;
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
  background: white;
  border-radius: 8px;
}

.submissions-stats {
  margin-bottom: 2rem;
}

.stat-card {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1.5rem 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stat-label {
  font-size: 0.9rem;
  color: #666;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #646cff;
}

.submissions-table {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.table-header {
  display: grid;
  grid-template-columns: 2fr 2fr 1fr;
  gap: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  font-weight: 600;
  border-bottom: 2px solid #e0e0e0;
}

.table-row {
  display: grid;
  grid-template-columns: 2fr 2fr 1fr;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.2s;
}

.table-row:hover {
  background: #f8f9fa;
}

.table-row.expanded {
  grid-template-columns: 1fr;
}

.table-row.expanded > .table-cell {
  display: inline;
  margin-right: 1rem;
}

.table-cell {
  display: flex;
  align-items: center;
}

.table-cell.actions {
  gap: 0.5rem;
  justify-content: flex-end;
}

.submission-details {
  grid-column: 1 / -1;
  margin-top: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.detail-row {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 1rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e0e0e0;
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-row strong {
  color: #555;
}

.detail-row span {
  color: #333;
  word-break: break-word;
}
</style>
