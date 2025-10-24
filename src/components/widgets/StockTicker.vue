<template>
  <div class="widget stock-ticker">
    <div class="widget-header">
      <h3>Stock Ticker</h3>
    </div>
    
    <div class="widget-content">
      <div v-if="loading" class="loading">
        <div v-for="i in 2" :key="i" class="skeleton-stock">
          <div class="skeleton-text"></div>
          <div class="skeleton-text short"></div>
        </div>
      </div>
      
      <div v-else-if="error" class="error">
        <p>Failed to load stock data</p>
        <button @click="refetch" class="retry-btn">Retry</button>
      </div>
      
      <div v-else-if="data" class="stocks-list">
        <div v-for="stock in data" :key="stock.symbol" class="stock-item">
          <div class="stock-symbol">{{ stock.symbol }}</div>
          <div class="stock-price">${{ stock.price.toFixed(2) }}</div>
          <div class="stock-change" :class="{ positive: stock.change > 0, negative: stock.change < 0 }">
            {{ stock.change > 0 ? '+' : '' }}{{ stock.change.toFixed(2) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataFetcher } from '@/composables/useDataFetcher'

interface StockData {
  symbol: string
  price: number
  change: number
}

interface Props {
  settings: {
    symbols: string[]
  }
}

const props = defineProps<Props>()

const symbolsParam = props.settings.symbols.join(',')
const { data, loading, error, refetch } = useDataFetcher<StockData[]>(`/api/stocks?symbols=${symbolsParam}`)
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
  gap: 16px;
}

.skeleton-stock {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.skeleton-text {
  height: 16px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}

.skeleton-text.short {
  width: 40%;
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

.stocks-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stock-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.stock-item:last-child {
  border-bottom: none;
}

.stock-symbol {
  font-weight: 600;
  color: #333;
  font-size: 16px;
}

.stock-price {
  font-weight: 600;
  color: #333;
  font-size: 16px;
}

.stock-change {
  font-weight: 600;
  font-size: 14px;
  padding: 4px 8px;
  border-radius: 4px;
}

.stock-change.positive {
  background: #d4edda;
  color: #155724;
}

.stock-change.negative {
  background: #f8d7da;
  color: #721c24;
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
  .stock-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .stock-symbol {
    font-size: 14px;
  }
  
  .stock-price {
    font-size: 14px;
  }
  
  .stock-change {
    font-size: 12px;
  }
}
</style>
