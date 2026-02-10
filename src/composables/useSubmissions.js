import { ref } from 'vue'

const STORAGE_KEY = 'form-builder-submissions'

export function useSubmissions() {
  const submissions = ref([])

  function loadSubmissions(formId = null) {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      const allSubmissions = stored ? JSON.parse(stored) : []
      
      if (formId) {
        submissions.value = allSubmissions.filter(s => s.formId === formId)
      } else {
        submissions.value = allSubmissions
      }
      
      return submissions.value
    } catch (error) {
      console.error('Error loading submissions:', error)
      return []
    }
  }

  function saveSubmission(formId, data) {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      const allSubmissions = stored ? JSON.parse(stored) : []
      
      const submission = {
        formId,
        submissionId: `sub-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        data,
        submittedAt: new Date().toISOString()
      }
      
      allSubmissions.push(submission)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allSubmissions))
      
      return submission
    } catch (error) {
      console.error('Error saving submission:', error)
      return null
    }
  }

  function deleteSubmission(submissionId) {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      const allSubmissions = stored ? JSON.parse(stored) : []
      const filtered = allSubmissions.filter(s => s.submissionId !== submissionId)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
      loadSubmissions()
      return true
    } catch (error) {
      console.error('Error deleting submission:', error)
      return false
    }
  }

  function exportSubmissionsAsJSON(formId) {
    loadSubmissions(formId)
    const dataStr = JSON.stringify(submissions.value, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `submissions-${formId}-${Date.now()}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  function exportSubmissionsAsCSV(formId, formSchema) {
    loadSubmissions(formId)
    
    if (submissions.value.length === 0) return
    
    // Get all field IDs from the form schema
    const fields = formSchema.fields
    const headers = ['Submission ID', 'Submitted At', ...fields.map(f => f.label)]
    
    // Create CSV rows
    const rows = submissions.value.map(sub => {
      const row = [
        sub.submissionId,
        new Date(sub.submittedAt).toLocaleString(),
        ...fields.map(f => {
          const value = sub.data[f.id]
          if (Array.isArray(value)) {
            return value.join('; ')
          }
          return value || ''
        })
      ]
      return row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    })
    
    const csv = [headers.join(','), ...rows].join('\n')
    const dataBlob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `submissions-${formId}-${Date.now()}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return {
    submissions,
    loadSubmissions,
    saveSubmission,
    deleteSubmission,
    exportSubmissionsAsJSON,
    exportSubmissionsAsCSV
  }
}
