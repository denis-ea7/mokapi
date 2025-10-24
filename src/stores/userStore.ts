import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: number
  name: string
  city: string
}

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null)
  const userCity = computed(() => user.value?.city || null)

  const setUser = (userData: User) => {
    user.value = userData
  }

  const clearUser = () => {
    user.value = null
  }

  return {
    user,
    userCity,
    setUser,
    clearUser
  }
})
