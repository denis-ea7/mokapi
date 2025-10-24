<template>
  <div class="widget weather">
    <div class="widget-header">
      <h3>Weather</h3>
      <div class="city-indicator">
        <span v-if="currentCity">{{ currentCity }}</span>
        <span v-else class="default">Default</span>
      </div>
    </div>
    
    <div class="widget-content">
      <div v-if="loading" class="loading">
        <div class="skeleton-icon"></div>
        <div class="skeleton-text"></div>
        <div class="skeleton-text short"></div>
      </div>
      
      <div v-else-if="error" class="error">
        <p>Failed to load weather data</p>
        <button @click="refetch" class="retry-btn">Retry</button>
      </div>
      
      <div v-else-if="data" class="weather-info">
        <div class="weather-icon">
          <span>{{ getWeatherIcon(data.description) }}</span>
        </div>
        <div class="temperature">
          <span class="temp-value">{{ data.temperature }}°</span>
          <span class="temp-unit">C</span>
        </div>
        <div class="description">{{ data.description }}</div>
        <div class="city">{{ data.city }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useDataFetcher } from '@/composables/useDataFetcher'
import { useUserStore } from '@/stores/userStore'

interface WeatherData {
  city: string
  temperature: number
  description: string
}

interface Props {
  settings: {
    defaultCity: string
  }
}

const props = defineProps<Props>()
const userStore = useUserStore()

// Determine which city to use for weather
const currentCity = computed(() => {
  return userStore.userCity || props.settings.defaultCity
})

const { data, loading, error, refetch } = useDataFetcher<WeatherData>(`/api/weather?city=${currentCity.value}`)

// Watch for city changes and refetch weather data
watch(currentCity, (newCity) => {
  if (newCity) {
    refetch()
  }
})

const getWeatherIcon = (description: string): string => {
  const desc = description.toLowerCase()
  if (desc.includes('sunny')) return '☀️'
  if (desc.includes('cloudy')) return '☁️'
  if (desc.includes('rain')) return '🌧️'
  if (desc.includes('snow')) return '❄️'
  return '🌤️'
}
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
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.widget-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.city-indicator {
  font-size: 12px;
  color: #666;
  background: #e9ecef;
  padding: 4px 8px;
  border-radius: 12px;
}

.city-indicator .default {
  color: #999;
}

.widget-content {
  padding: 20px;
}

.loading {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}

.skeleton-icon {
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

.weather-info {
  text-align: center;
}

.weather-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.temperature {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 4px;
  margin-bottom: 8px;
}

.temp-value {
  font-size: 36px;
  font-weight: bold;
  color: #333;
}

.temp-unit {
  font-size: 18px;
  color: #666;
}

.description {
  font-size: 16px;
  color: #666;
  margin-bottom: 4px;
  text-transform: capitalize;
}

.city {
  font-size: 14px;
  color: #999;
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
  .weather-icon {
    font-size: 36px;
  }
  
  .temp-value {
    font-size: 28px;
  }
  
  .temp-unit {
    font-size: 16px;
  }
}
</style>
