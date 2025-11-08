<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const productId = route.params.id;

const product = ref(null);
const isLoading = ref(true);
const error = ref('');

const API_URL = `http://sabbirbd.intelsofts.com/restaurant/public/api/products/${productId}`;

const fetchProduct = async () => {
  try {
    const res = await fetch(API_URL, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) throw new Error(res.status === 404 ? 'Product not found.' : `Error ${res.status}`);

    const data = await res.json();
    product.value = data.product;
  } catch (err) {
    error.value = err.message || 'Failed to load product.';
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchProduct);
</script>

<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Product Details</h1>
      <router-link to="/products" class="btn btn-secondary">Back to Products</router-link>
    </div>

    <div v-if="isLoading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-else-if="product" class="card shadow-sm">
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-4 text-center">
            <img
              v-if="product.photo"
              :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${product.photo}`"
              alt="Product"
              class="img-fluid rounded border mb-3"
              style="width: 180px; height: 180px; object-fit: cover;"
            />
            <div v-else class="d-flex align-items-center justify-content-center bg-light border rounded"
                 style="width: 180px; height: 180px;">
              <i class="bi bi-box-seam fs-1 text-secondary"></i>
            </div>
          </div>

          <div class="col-md-8">
            <h5 class="mb-3">Product Information</h5>
            <dl class="row mb-0">
              <dt class="col-sm-3">ID</dt>
              <dd class="col-sm-9">{{ product.id }}</dd>

              <dt class="col-sm-3">Name</dt>
              <dd class="col-sm-9">{{ product.name }}</dd>

              <dt class="col-sm-3">Description</dt>
              <dd class="col-sm-9">{{ product.description || 'N/A' }}</dd>

              <dt class="col-sm-3">Weight</dt>
              <dd class="col-sm-9">{{ product.weight || 'N/A' }}</dd>

              <dt class="col-sm-3">Price</dt>
              <dd class="col-sm-9">{{ product.offer_price ?? 'Not specified' }}</dd>

              <dt class="col-sm-3">Barcode</dt>
              <dd class="col-sm-9">{{ product.barcode }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="card-footer text-end">
        <router-link :to="`/products/edit/${product.id}`" class="btn btn-primary">
          Edit Product
        </router-link>
      </div>
    </div>

    <div v-else class="alert alert-warning">Product data could not be loaded or found.</div>
  </div>
</template>

<style scoped>
.card {
  transition: transform 0.2s;
}
.card:hover {
  transform: translateY(-2px);
}
dt {
  font-weight: 500;
}
</style>
