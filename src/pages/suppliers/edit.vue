<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const API_BASE = 'http://sabbirbd.intelsofts.com/restaurant/public/api/'

// Reactive state for form, loading, errors, submitting status
const supplier = ref({
  name: '',
  mobile: '',
  email: '',
  photo: null,
})

const loading = ref(true)
const error = ref('')
const submitting = ref(false)

// Fetch supplier data by ID
async function fetchSupplier() {
  try {
    const res = await fetch(`${API_BASE}suppliers/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to fetch supplier data')

    const data = await res.json()

    supplier.value.name = data.name
    supplier.value.mobile = data.mobile
    supplier.value.email = data.email
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

// Update photo on file input change
function onFileChange(event) {
  supplier.value.photo = event.target.files[0] || null
}

// Submit updated supplier data
async function updateSupplier() {
  submitting.value = true
  error.value = ''

  try {
    const formData = new FormData()
    formData.append('name', supplier.value.name)
    formData.append('mobile', supplier.value.mobile)
    formData.append('email', supplier.value.email)
    if (supplier.value.photo) formData.append('photo', supplier.value.photo)
    formData.append('_method', 'PUT') // Laravel requires _method for PUT

    const res = await fetch(`${API_BASE}suppliers/${route.params.id}`, {
      method: 'POST', // POST with _method=PUT
      body: formData,
    })

    if (!res.ok) throw new Error('Failed to update supplier')

    router.push('/suppliers')
  } catch (err) {
    error.value = err.message
  } finally {
    submitting.value = false
  }
}

// Fetch supplier data on mount
onMounted(fetchSupplier)
</script>

<template>
  <div class="container mt-5" style="max-width: 600px;">
    <h2>Edit Supplier</h2>

    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-3">Loading supplier info...</p>
    </div>

    <div v-else>
      <form @submit.prevent="updateSupplier" enctype="multipart/form-data" novalidate>
        <div v-if="error" class="alert alert-danger">{{ error }}</div>

        <div class="mb-3">
          <label for="name" class="form-label">Name</label>
          <input
            id="name"
            v-model="supplier.name"
            type="text"
            class="form-control"
            placeholder="Supplier Name"
            required
          />
        </div>

        <div class="mb-3">
          <label for="mobile" class="form-label">Mobile</label>
          <input
            id="mobile"
            v-model="supplier.mobile"
            type="tel"
            class="form-control"
            placeholder="Mobile Number"
          />
        </div>

        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input
            id="email"
            v-model="supplier.email"
            type="email"
            class="form-control"
            placeholder="Email Address"
          />
        </div>

        <div class="mb-3">
          <label for="photo" class="form-label">Photo (optional)</label>
          <input
            id="photo"
            type="file"
            accept="image/*"
            class="form-control"
            @change="onFileChange"
          />
        </div>

        <button type="submit" class="btn btn-primary" :disabled="submitting">
          <span v-if="submitting" class="spinner-border spinner-border-sm me-2"></span>
          Update Supplier
        </button>

        <router-link to="/suppliers" class="btn btn-secondary ms-2">Cancel</router-link>
      </form>
    </div>
  </div>
</template>
