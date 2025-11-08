<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const customerId = route.params.id;

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `customers/${customerId}`;

const customer = ref({
  id: customerId, // Ensure ID is part of the customer object for clarity
  name: '',
  mobile: '',
  email: '',
  photo: '', // To store the existing photo URL
});

const file = ref(null); // For new file upload
const message = ref('');
const successMessage = ref('');
const errorMessage = ref('');

// Fetch customer data on component mount
onMounted(async () => {
  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    let fetchedCustomer = await response.json();
    // Assuming the API returns the customer object directly or within a 'customer' key
    // Adjust this line if your API wraps the customer data (e.g., c.customer)
    customer.value = { ...customer.value, ...fetchedCustomer }; // Merge fetched data
    console.log("Fetched Customer:", customer.value);

  } catch (err) {
    console.error('Fetch Error:', err);
    errorMessage.value = 'Failed to load customer data: ' + err.message;
  }
});

function handleFile(event) {
  file.value = event.target.files[0];
}

async function submitCustomer() {
  // Clear previous messages
  successMessage.value = '';
  errorMessage.value = '';

  const formData = new FormData();
  formData.append('name', customer.value.name);
  formData.append('mobile', customer.value.mobile);
  formData.append('email', customer.value.email);

  if (file.value) {
    formData.append('photo', file.value); // New image file
  }

  // Laravel/PHP APIs often expect _method PUT for updates via POST for FormData
  // If your backend specifically expects a PUT request with FormData, you might need this:
  formData.append('_method', 'PUT');

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST', // Use POST with _method PUT if your API requires it for FormData updates
      // OR if your API directly supports PUT with FormData, change to:
      // method: 'PUT',
      body: formData,
    });

    const result = await response.json();

    if (response.ok) {
      successMessage.value = result.message || 'Customer updated successfully!';
      // Optionally update the displayed photo if a new one was uploaded
      if (result.new_photo_path) { // Assuming your API returns the new photo path
        customer.value.photo = result.new_photo_path;
      }
      file.value = null; // Clear the selected file

      // Optionally reset the file input visually
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) {
        fileInput.value = '';
      }

    } else {
      errorMessage.value = result.message || 'Failed to update customer.';
      // Display validation errors if any
      if (result.errors) {
        for (const key in result.errors) {
          errorMessage.value += `\n${key}: ${result.errors[key].join(', ')}`;
        }
      }
    }
  } catch (error) {
    errorMessage.value = 'An error occurred: ' + error.message;
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Edit Customer</h1>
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
          v-model="customer.name"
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
          v-model="customer.mobile"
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
          v-model="customer.email"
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
        <label for="photo" class="form-label">Current Photo</label>
        <div class="mb-2">
          <img
            v-if="customer.photo"
            :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${customer.photo}`"
            alt="Current Customer Photo"
            class="img-thumbnail"
            style="width: 150px; height: 150px; object-fit: cover;"
          />
          <span v-else class="text-muted">No photo available.</span>
        </div>

        <label for="newPhoto" class="form-label">Upload New Photo (Optional)</label>
        <input
          type="file"
          class="form-control"
          id="newPhoto"
          name="photo"
          @change="handleFile"
          accept="image/*"
        />
        <div class="form-text">
          Select a new image to replace the current one.
        </div>
      </div>

      <div class="d-grid gap-2">
        <button type="submit" class="btn btn-primary btn-lg">
          Update Customer
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
/* Optional: Add custom styles if needed */
.img-thumbnail {
  border-radius: 0.25rem;
}
</style>