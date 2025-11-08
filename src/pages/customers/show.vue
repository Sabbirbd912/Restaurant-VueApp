<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const customerId = route.params.id;

const customer = ref({}); // Initialize as an empty object
const isLoading = ref(true); // To show loading state
const error = ref(null); // To handle fetch errors

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `customers/${customerId}`;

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
    console.log(data);

  } catch (err) {
    console.error('Fetch Error:', err);
    error.value = err.message || 'Failed to load customer details.';
  } finally {
    isLoading.value = false; // Hide loading state regardless of success or failure
  }
});
</script>

<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Customer Details</h1>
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

    <div v-else-if="customer.id" class="card shadow-sm">
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-4 text-center">
            <img
              v-if="customer.photo"
              :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${customer.photo}`"
              alt="Customer Photo"
              class="img-fluid rounded mb-3 border border-3 border-light-subtle"
              style="width: 180px; height: 180px; object-fit: cover;"
            />
            <div v-else class="text-muted border rounded d-flex align-items-center justify-content-center bg-light"
                 style="width: 180px; height: 180px;">
                <i class="bi bi-person-fill fs-1 text-secondary"></i>
            </div>
          </div>
          <div class="col-md-8">
            <h5 class="card-title mb-3">Customer Information</h5>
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
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end gap-2">
        <router-link :to="`/customers/edit/${customer.id}`" class="btn btn-primary">
          Edit Customer
        </router-link>
        </div>
    </div>

    <div v-else class="alert alert-warning" role="alert">
      Customer data could not be loaded or found.
    </div>
  </div>
</template>

<style scoped>
/* You can add custom styles here if needed */
</style>