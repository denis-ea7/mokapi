import { ref, Ref } from 'vue'
import axios from 'axios'

export interface DataFetcherState<T> {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<Error | null>
  refetch: () => Promise<void>
}

export function useDataFetcher<T>(url: string): DataFetcherState<T> {
  const data = ref<T | null>(null)
  const loading = ref(false)
  const error = ref<Error | null>(null)

  const fetchData = async () => {
    loading.value = true
    error.value = null
    
    try {
      const response = await axios.get<T>(url)
      data.value = response.data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Unknown error occurred')
    } finally {
      loading.value = false
    }
  }

  const refetch = async () => {
    await fetchData()
  }

  // Initial fetch
  fetchData()

  return {
    data,
    loading,
    error,
    refetch
  }
}
