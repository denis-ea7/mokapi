<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1>Dashboard</h1>
      <button v-if="error" @click="refetch" class="retry-btn">Retry</button>
    </div>
    
    <div v-if="loading" class="dashboard-loading">
      <div class="loading-grid">
        <div v-for="i in 3" :key="i" class="skeleton-widget"></div>
      </div>
    </div>
    
    <div v-else-if="error" class="dashboard-error">
      <p>Failed to load dashboard configuration</p>
    </div>
    
    <div v-else-if="data" class="dashboard-grid">
      <component
        v-for="widget in data"
        :key="widget.id"
        :is="getWidgetComponent(widget.component)"
        :settings="widget.settings"
        class="widget-container"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { useDataFetcher } from '@/composables/useDataFetcher'

interface WidgetConfig {
  id: number
  component: string
  settings: Record<string, any>
}

// Async component loading
const UserProfile = defineAsyncComponent(() => import('./widgets/UserProfile.vue'))
const Weather = defineAsyncComponent(() => import('./widgets/Weather.vue'))
const StockTicker = defineAsyncComponent(() => import('./widgets/StockTicker.vue'))

const { data, loading, error, refetch } = useDataFetcher<WidgetConfig[]>('/api/dashboard')

const getWidgetComponent = (componentName: string) => {
  const components: Record<string, any> = {
    UserProfile,
    Weather,
    StockTicker
  }
  return components[componentName] || null
}
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.dashboard-header h1 {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  color: #333;
}

.retry-btn {
  padding: 8px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.retry-btn:hover {
  background: #0056b3;
}

.dashboard-loading {
  margin-top: 20px;
}

.loading-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.skeleton-widget {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: 200px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

.dashboard-error {
  text-align: center;
  color: #dc3545;
  font-size: 18px;
  margin-top: 40px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.widget-container {
  min-height: 200px;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (max-width: 768px) {
  .dashboard {
    padding: 16px;
  }
  
  .dashboard-header h1 {
    font-size: 24px;
  }
  
  .dashboard-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .loading-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .dashboard {
    padding: 12px;
  }
  
  .dashboard-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
}
</style>
