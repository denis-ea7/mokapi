<template>
  <div class="widget user-profile">
    <div class="widget-header">
      <h3>User Profile</h3>
    </div>
    
    <div class="widget-content">
      <div v-if="loading" class="loading">
        <div class="skeleton-avatar"></div>
        <div class="skeleton-text"></div>
        <div class="skeleton-text short"></div>
      </div>
      
      <div v-else-if="error" class="error">
        <p>Failed to load user profile</p>
        <button @click="refetch" class="retry-btn">Retry</button>
      </div>
      
      <div v-else-if="data" class="user-info">
        <div class="avatar">
          <span>{{ data.name.charAt(0) }}</span>
        </div>
        <div class="user-details">
          <h4>{{ data.name }}</h4>
          <p class="city">{{ data.city }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { useDataFetcher } from '@/composables/useDataFetcher'
import { useUserStore } from '@/stores/userStore'

interface Props {
  settings: {
    userId: number
  }
}

const props = defineProps<Props>()
const userStore = useUserStore()

const { data, loading, error, refetch } = useDataFetcher(`/api/users/${props.settings.userId}`)

// Watch for data changes and update store
watch(data, (newData) => {
  if (newData) {
    userStore.setUser(newData)
  }
}, { immediate: true })
</script>

<style scoped>
.widget {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.widget-header {
  padding: 16px 20px;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
}

.widget-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.widget-content {
  padding: 20px;
}

.loading {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skeleton-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

.skeleton-text {
  height: 16px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}

.skeleton-text.short {
  width: 60%;
}

.error {
  text-align: center;
  color: #dc3545;
}

.retry-btn {
  margin-top: 8px;
  padding: 8px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #007bff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  font-weight: bold;
}

.user-details h4 {
  margin: 0 0 4px 0;
  font-size: 18px;
  color: #333;
}

.city {
  margin: 0;
  color: #666;
  font-size: 14px;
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
  .user-info {
    flex-direction: column;
    text-align: center;
  }
  
  .avatar {
    width: 50px;
    height: 50px;
    font-size: 20px;
  }
}
</style>
