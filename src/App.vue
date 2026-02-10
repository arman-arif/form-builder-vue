<script setup>
import { ref, computed } from 'vue'
import { useFormBuilder } from './composables/useFormBuilder.js'
import FormBuilder from './components/builder/FormBuilder.vue'
import FormsManager from './components/FormsManager.vue'
import SubmissionsViewer from './components/SubmissionsViewer.vue'

const currentView = ref('manager') // 'manager', 'builder', 'submissions'
const { loadFormSchema, formSchema } = useFormBuilder()
const viewingSubmissionsForm = ref(null)

function handleNewForm() {
  currentView.value = 'builder'
}

function handleEditForm(form) {
  loadFormSchema(form)
  currentView.value = 'builder'
}

function handleViewSubmissions(form) {
  viewingSubmissionsForm.value = form
  currentView.value = 'submissions'
}

function handleBackToManager() {
  currentView.value = 'manager'
}
</script>

<template>
  <div id="app">
    <header class="app-header">
      <div class="header-content">
        <h1 @click="handleBackToManager" class="app-title">
          📋 Form Builder
        </h1>
        <p class="app-subtitle">Create beautiful forms with drag and drop</p>
      </div>
    </header>

    <main class="app-main">
      <FormsManager
        v-if="currentView === 'manager'"
        @newForm="handleNewForm"
        @editForm="handleEditForm"
        @viewSubmissions="handleViewSubmissions"
      />
      
      <FormBuilder
        v-else-if="currentView === 'builder'"
      />
      
      <SubmissionsViewer
        v-else-if="currentView === 'submissions'"
        :formSchema="viewingSubmissionsForm"
        @back="handleBackToManager"
      />
    </main>

    <footer class="app-footer">
      <p>Built with Vue.js • Made with ❤️</p>
    </footer>
  </div>
</template>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #646cff 0%, #535bf2 100%);
  color: white;
  padding: 2rem 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  text-align: center;
}

.app-title {
  margin: 0;
  font-size: 2.5rem;
  cursor: pointer;
  transition: transform 0.2s;
}

.app-title:hover {
  transform: scale(1.05);
}

.app-subtitle {
  margin: 0.5rem 0 0 0;
  font-size: 1.1rem;
  opacity: 0.9;
}

.app-main {
  flex: 1;
  padding: 2rem 1rem;
  background: #f5f5f5;
}

.app-footer {
  background: white;
  padding: 1.5rem;
  text-align: center;
  color: #666;
  border-top: 1px solid #e0e0e0;
}

.app-footer p {
  margin: 0;
  font-size: 0.9rem;
}
</style>
