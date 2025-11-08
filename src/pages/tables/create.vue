<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api'
const endpoint = '/tables'

const form = ref({
  name: '',
  seats: 1,
  status: 0,
  photo: null
})

const loading = ref(false)
const message = ref('')
const error = ref('')

// ফাইল সিলেক্ট ইভেন্ট হ্যান্ডলার
function handleFileUpload(e) {
  form.value.photo = e.target.files[0] || null
}

// ফর্ম সাবমিট ফাংশন
async function handleSubmit() {
  loading.value = true
  message.value = ''
  error.value = ''

  const formData = new FormData()
  formData.append('name', form.value.name)
  formData.append('seats', form.value.seats)
  formData.append('status', form.value.status)
  if (form.value.photo) {
    formData.append('photo', form.value.photo)
  }

  try {
    const res = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      body: formData
    })
    const data = await res.json()
    if (data.success) {
      message.value = '🔖 Table created successfully!'
      setTimeout(() => router.push('/tables'), 800)
    } else {
      error.value = 'Failed to save. Check input and try again.'
    }
  } catch (err) {
    console.error(err)
    error.value = 'An error occurred. Try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4">Add New Table</h2>
    <form @submit.prevent="handleSubmit" enctype="multipart/form-data">
      <div class="mb-3">
        <label class="form-label">Table Name</label>
        <input v-model="form.name" type="text" class="form-control" placeholder="Enter table name" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Seats</label>
        <input v-model.number="form.seats" type="number" min="1" class="form-control" placeholder="Number of seats" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Status</label>
        <select v-model.number="form.status" class="form-select">
          <option :value="0">Available</option>
          <option :value="1">Booked</option>
        </select>
      </div>
      <div class="mb-3">
        <label class="form-label">Photo (optional)</label>
        <input @change="handleFileUpload" type="file" class="form-control" accept="image/*" />
      </div>
      <div class="mb-3">
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Saving...' : 'Save Table' }}
        </button>
      </div>
      <div v-if="message" class="alert alert-success">
        {{ message }}
      </div>
      <div v-if="error" class="alert alert-danger">
        {{ error }}
      </div>
    </form>
  </div>
</template>

<style scoped>
/* Left-align layout, normal Bootstrap container */
.container {
  max-width: 600px;
}
</style>