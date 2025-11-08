<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const API_BASE = 'http://sabbirbd.intelsofts.com/restaurant/public/api/'

const supplier = ref(null)
const loading = ref(true)
const error = ref('')
const deleting = ref(false)

// Supplier fetch
async function fetchSupplier() {
  try {
    const res = await fetch(`${API_BASE}suppliers/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to fetch supplier data')
    supplier.value = await res.json()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

// Delete supplier
async function deleteSupplier() {
  if (!confirm('Are you sure you want to delete this supplier?')) return

  deleting.value = true
  error.value = ''

  try {
    const res = await fetch(`${API_BASE}suppliers/${route.params.id}`, {
      method: 'DELETE',
    })
    if (!res.ok) throw new Error('Failed to delete supplier')
    router.push('/suppliers')
  } catch (err) {
    error.value = err.message
  } finally {
    deleting.value = false
  }
}

onMounted(fetchSupplier)
</script>

<template>
  <div class="container mt-5" style="max-width: 600px;">
    <h2>Delete Supplier</h2>

    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-danger" role="status"></div>
      <p class="mt-3">Loading supplier info...</p>
    </div>

    <div v-else-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-else>
      <p>Are you sure you want to delete the supplier <strong>{{ supplier.name }}</strong>?</p>

      <div class="mb-3">
        <img
          v-if="supplier.photo"
          :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${supplier.photo}`"
          alt="Supplier Photo"
          class="img-thumbnail"
          style="max-width: 150px;"
        />
      </div>

      <button
        class="btn btn-danger"
        @click="deleteSupplier"
        :disabled="deleting"
      >
        <span v-if="deleting" class="spinner-border spinner-border-sm me-2"></span>
        Delete
      </button>
      <router-link to="/suppliers" class="btn btn-secondary ms-2">Cancel</router-link>
    </div>
  </div>
</template>
