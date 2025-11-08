<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();
const customerId = route.params.id;

const customer = ref({}); // Initialize as an empty object
const isLoading = ref(true); // To show loading state
const error = ref(null); // To handle fetch errors
const deleteMessage = ref(''); // For feedback after delete attempt

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `customers/${customerId}`;

// Fetch customer details on component mount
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
      if (response.status === 404) {
        throw new Error('Customer not found.');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    let data = await response.json();
    customer.value = data; // Assuming the API returns the customer object directly
    console.log("Customer fetched for deletion:", data);

  } catch (err) {
    console.error('Fetch Error:', err);
    error.value = err.message || 'Failed to load customer details.';
  } finally {
    isLoading.value = false;
  }
});

async function handleDelete() {
  deleteMessage.value = ''; // Clear previous messages
  if (confirm("Are you absolutely sure you want to delete this customer? This action cannot be undone.")) {
    try {
      const response = await fetch(`${baseUrl}${endpoint}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (response.ok) {
        // No need to parse response.json() if you're just redirecting on success
        deleteMessage.value = 'Customer deleted successfully!';
        setTimeout(() => {
          router.push('/customers'); // Redirect to customer list after a short delay
        }, 1000); // Give user a moment to see the success message
      } else {
        const result = await response.json();
        deleteMessage.value = result.message || 'Failed to delete customer.';
      }

    } catch (err) {
      console.error('Delete Error:', err);
      deleteMessage.value = 'An error occurred during deletion: ' + err.message;
    }
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Delete Customer</h1>
      <router-link to="/customers" class="btn btn-secondary">
        Back to Customers
      </router-link>
    </div>

    <div v-if="isLoading" class="d-flex justify-content-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>

    <div v-else-if="customer.id" class="card border-danger shadow-sm">
      <div class="card-header bg-danger text-white">
        <h5 class="mb-0">Confirmation Required</h5>
      </div>
      <div class="card-body">
        <p class="card-text fs-5 text-danger">
          <strong>Are you absolutely sure you want to delete this customer? This action cannot be undone.</strong>
        </p>
        <hr>
        <h6 class="card-subtitle mb-2 text-muted">Customer Details:</h6>
        <dl class="row mb-0">
          <dt class="col-sm-3">ID:</dt>
          <dd class="col-sm-9">{{ customer.id }}</dd>

          <dt class="col-sm-3">Name:</dt>
          <dd class="col-sm-9">{{ customer.name }}</dd>

          <dt class="col-sm-3">Mobile:</dt>
          <dd class="col-sm-9">{{ customer.mobile }}</dd>

          <dt class="col-sm-3">Email:</dt>
          <dd class="col-sm-9">{{ customer.email }}</dd>
        </dl>

        <div v-if="customer.photo" class="mt-3">
          <h6 class="card-subtitle mb-2 text-muted">Current Photo:</h6>
          <img
            :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${customer.photo}`"
            alt="Customer Photo"
            class="img-thumbnail"
            style="width: 100px; height: 100px; object-fit: cover;"
          />
        </div>

        <div v-if="deleteMessage" :class="{'alert-success': responseOk, 'alert-danger': !responseOk}" class="alert mt-3" role="alert">
          {{ deleteMessage }}
        </div>

      </div>
      <div class="card-footer d-flex justify-content-end gap-2">
        <router-link to="/customers" class="btn btn-outline-secondary">
          Cancel
        </router-link>
        <button type="button" class="btn btn-danger" @click="handleDelete">
          <i class="bi bi-trash-fill me-1"></i> Confirm Delete
        </button>
      </div>
    </div>

    <div v-else class="alert alert-warning" role="alert">
      Customer data could not be loaded for deletion.
    </div>
  </div>
</template>

<style scoped>
/* Optional: Custom styles here */
</style>