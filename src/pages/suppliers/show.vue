<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const supplier = ref(null);
const loading = ref(true);
const error = ref('');

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';

const fetchSupplier = async () => {
  try {
    const res = await fetch(`${baseUrl}suppliers/${route.params.id}`);
    if (!res.ok) throw new Error('Failed to load supplier data');
    supplier.value = await res.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

onMounted(fetchSupplier);
</script>

<template>
  <div class="container mt-5">

    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-3">Loading supplier details...</p>
    </div>

    <div v-else-if="error" class="alert alert-danger text-center">
      {{ error }}
    </div>

    <div v-else class="card shadow border-0 mx-auto" style="max-width: 700px;">
      <div class="row g-0">
        <div class="col-md-4 text-center p-3">
          <img
            :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${supplier.photo}`"
            alt="Supplier Photo"
            class="img-fluid rounded-circle border"
            style="width: 150px; height: 150px; object-fit: cover;"
            @error="$event.target.src = 'https://via.placeholder.com/150'"
          />
        </div>
        <div class="col-md-8">
          <div class="card-body">
            <h4 class="card-title mb-3">{{ supplier.name }}</h4>
            <p class="mb-2">
              <i class="bi bi-telephone-fill text-primary me-2"></i>
              <strong>Mobile:</strong> {{ supplier.mobile }}
            </p>
            <p class="mb-2">
              <i class="bi bi-envelope-fill text-success me-2"></i>
              <strong>Email:</strong> {{ supplier.email }}
            </p>
            <div class="mt-4">
              <router-link to="/suppliers" class="btn btn-secondary me-2">← Back to List</router-link>
              <router-link :to="`/suppliers/edit/${supplier.id}`" class="btn btn-warning">Edit Supplier</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.card-title {
  font-weight: 600;
}
</style>
