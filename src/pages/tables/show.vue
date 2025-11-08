<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const tableId = route.params.id;

const table = ref({});
const isLoading = ref(true);
const error = ref(null);

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `tables/${tableId}`;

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
        throw new Error('Table not found.');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    let data = await response.json();
    table.value = data;
    console.log(data);
  } catch (err) {
    console.error('Fetch Error:', err);
    error.value = err.message || 'Failed to load table details.';
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Table Details</h1>
      <router-link to="/tables" class="btn btn-secondary">Back to Tables</router-link>
    </div>

    <div v-if="isLoading" class="d-flex justify-content-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>

    <div v-else-if="table.id" class="card shadow-sm">
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-4 text-center">
            <img
              v-if="table.photo"
              :src="table.photo.startsWith('http') ? table.photo : `http://sabbirbd.intelsofts.com/restaurant/public/img/${table.photo}`"
              alt="Table Photo"
              class="img-fluid rounded mb-3 border border-3 border-light-subtle"
              style="width: 180px; height: 180px; object-fit: cover;"
            />
            <div v-else class="text-muted border rounded d-flex align-items-center justify-content-center bg-light"
                 style="width: 180px; height: 180px;">
              <i class="bi bi-grid-fill fs-1 text-secondary"></i>
            </div>
          </div>

          <div class="col-md-8">
            <h5 class="card-title mb-3">Table Information</h5>
            <dl class="row mb-0">
              <dt class="col-sm-3">ID:</dt>
              <dd class="col-sm-9">{{ table.id }}</dd>

              <dt class="col-sm-3">Name:</dt>
              <dd class="col-sm-9">{{ table.name }}</dd>

              <dt class="col-sm-3">Seats:</dt>
              <dd class="col-sm-9">{{ table.seats }}</dd>

              <dt class="col-sm-3">Status:</dt>
              <dd class="col-sm-9">
                <span :class="{
                  'badge bg-success': table.status === 0,
                  'badge bg-danger': table.status === 1
                }">
                  {{ table.status === 0 ? 'Available' : 'Occupied' }}
                </span>
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="card-footer d-flex justify-content-end gap-2">
        <router-link :to="`/tables/edit/${table.id}`" class="btn btn-primary">
          Edit Table
        </router-link>
      </div>
    </div>

    <div v-else class="alert alert-warning" role="alert">
      Table data could not be loaded or found.
    </div>
  </div>
</template>

<style scoped>
/* Optional styles can be added here */
</style>
