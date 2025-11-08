<script setup>
import { ref } from 'vue';

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `customers`;

const product = ref({
  name: '',
  mobile: '',
  email: '',
  photo: '', // Optional, for preview or existing image
});

const file = ref(null);
const message = ref('');
const successMessage = ref('');
const errorMessage = ref('');

function handleFile(event) {
  file.value = event.target.files[0];
}

async function submitCustomer() {
  // Clear previous messages
  successMessage.value = '';
  errorMessage.value = '';
  message.value = '';

  const formData = new FormData();
  formData.append('name', product.value.name);
  formData.append('mobile', product.value.mobile);
  formData.append('email', product.value.email);
  if (file.value) {
    formData.append('photo', file.value); // image file
  }

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json', // ✅ important
      },
      body: formData,
    });

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const result = await response.json();

      if (response.ok) {
        successMessage.value = result.message || 'Customer created successfully!';
        product.value = { name: '', mobile: '', email: '' };
        file.value = null;
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.value = '';
      } else {
        errorMessage.value = result.message || 'Failed to create customer.';
        if (result.errors) {
          for (const key in result.errors) {
            errorMessage.value += `\n${key}: ${result.errors[key].join(', ')}`;
          }
        }
      }
    } else {
      const html = await response.text();
      errorMessage.value = 'Server returned HTML instead of JSON. Check API route or backend.';
      console.error('Raw response:', html);
    }

  } catch (error) {
    errorMessage.value = 'An error occurred: ' + error.message;
  }
}
</script>

<template>
  <div class="container ps-4 mt-2">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Create Customer</h1>
      <router-link to="/customers" class="btn btn-secondary">
        Back to Customers
      </router-link>
    </div>

    <div v-if="successMessage" class="alert alert-success alert-dismissible fade show" role="alert">
      {{ successMessage }}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>

    <div v-if="errorMessage" class="alert alert-danger alert-dismissible fade show" role="alert">
      {{ errorMessage }}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>

    <form @submit.prevent="submitCustomer" class="needs-validation" novalidate>
      <div class="mb-3">
        <label for="name" class="form-label">Name</label>
        <input
          v-model="product.name"
          type="text"
          class="form-control"
          id="name"
          name="name"
          required
        />
        <div class="invalid-feedback">
          Please provide a customer name.
        </div>
      </div>

      <div class="mb-3">
        <label for="mobile" class="form-label">Mobile</label>
        <input
          v-model="product.mobile"
          type="text"
          class="form-control"
          id="mobile"
          name="mobile"
          required
        />
        <div class="invalid-feedback">
          Please provide a mobile number.
        </div>
      </div>

      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input
          v-model="product.email"
          type="email"
          class="form-control"
          id="email"
          name="email"
          required
        />
        <div class="invalid-feedback">
          Please provide a valid email address.
        </div>
      </div>

      <div class="mb-3">
        <label for="photo" class="form-label">Photo</label>
        <input
          type="file"
          class="form-control"
          id="photo"
          name="photo"
          @change="handleFile"
          accept="image/*"
        />
        <div class="form-text">
          Upload an image for the customer.
        </div>
      </div>

      <div class="d-grid gap-2">
        <button type="submit" class="btn btn-primary btn-lg">
          Submit Customer
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
/* Optional custom styles */
</style>