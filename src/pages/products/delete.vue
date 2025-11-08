<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const productId = route.params.id;

const API_URL = `http://sabbirbd.intelsofts.com/restaurant/public/api/products/${productId}`;

const isDeleting = ref(false);
const successMessage = ref('');
const errorMessage = ref('');

const deleteProduct = async () => {
  const confirmed = window.confirm('Are you sure you want to delete this product?');

  if (!confirmed) return;

  isDeleting.value = true;
  successMessage.value = '';
  errorMessage.value = '';

  try {
    const response = await fetch(API_URL, {
      method: 'DELETE',
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Delete failed.');
    }

    successMessage.value = 'Product deleted successfully!';
    // Redirect to product list after a short delay
    setTimeout(() => {
      router.push('/products');
    }, 1500);
  } catch (error) {
    errorMessage.value = 'Error: ' + error.message;
  } finally {
    isDeleting.value = false;
  }
};
</script>

<template>
  <div class="container mt-5">
    <h2 class="mb-4">Delete Product</h2>

    <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>
    <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>

    <div class="alert alert-warning">
      <p>Are you sure you want to permanently delete this product (ID: <strong>{{ productId }}</strong>)?</p>
      <button @click="deleteProduct" class="btn btn-danger" :disabled="isDeleting">
        <span v-if="isDeleting" class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
        Delete Now
      </button>
      <router-link to="/products" class="btn btn-secondary ms-2">Cancel</router-link>
    </div>
  </div>
</template>

<style scoped>
.spinner-border-sm {
  margin-right: 5px;
}
</style>
