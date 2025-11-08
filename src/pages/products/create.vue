<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `products`;

const product = ref({
  name: '',
  offer_price: '',
  description: ''
});

const file = ref(null);
const successMessage = ref('');
const errorMessage = ref('');

function handleFile(event) {
  file.value = event.target.files[0];
}

async function submitProduct() {
  successMessage.value = '';
  errorMessage.value = '';

  const formData = new FormData();
  formData.append('name', product.value.name);
  formData.append('offer_price', product.value.offer_price);
  formData.append('description', product.value.description);

  // ✅ Optional fields with default values
  formData.append('manufacturer_id', 1);
  formData.append('regular_price', 0);
  formData.append('product_category_id', 1);
  formData.append('product_section_id', 1);
  formData.append('is_featured', 0);
  formData.append('star', 1);
  formData.append('is_brand', 0);
  formData.append('offer_discount', 0);
  formData.append('uom_id', 1);
  formData.append('weight', 0);
  formData.append('barcode', Math.floor(Math.random() * 1000000));
  formData.append('product_type_id', 1);
  formData.append('product_unit_id', 1);

  if (file.value) {
    formData.append('photo', file.value);
  }

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      body: formData
    });

    const result = await response.json();

    if (response.ok) {
      successMessage.value = result.message || 'Product created successfully!';
      product.value = { name: '', offer_price: '', description: '' };
      file.value = null;
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = '';
    } else {
      errorMessage.value = result.message || 'Failed to create product.';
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
  <div class="container ps-4 mt-2">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Create Product</h1>
      <router-link to="/products" class="btn btn-secondary">Back to Products</router-link>
    </div>

    <div v-if="successMessage" class="alert alert-success alert-dismissible fade show" role="alert">
      {{ successMessage }}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>

    <div v-if="errorMessage" class="alert alert-danger alert-dismissible fade show" role="alert">
      {{ errorMessage }}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>

    <form @submit.prevent="submitProduct" class="needs-validation" novalidate>
      <div class="mb-3">
        <label for="name" class="form-label">Product Name</label>
        <input v-model="product.name" type="text" class="form-control" id="name" required />
        <div class="invalid-feedback">Please enter the product name.</div>
      </div>

      <div class="mb-3">
        <label for="offer_price" class="form-label">Offer Price</label>
        <input v-model="product.offer_price" type="number" class="form-control" id="offer_price" required />
        <div class="invalid-feedback">Please enter the offer price.</div>
      </div>

      <div class="mb-3">
        <label for="description" class="form-label">Description</label>
        <textarea v-model="product.description" class="form-control" id="description" rows="3" required></textarea>
        <div class="invalid-feedback">Please enter a product description.</div>
      </div>

      <div class="mb-3">
        <label for="photo" class="form-label">Photo</label>
        <input type="file" class="form-control" id="photo" @change="handleFile" accept="image/*" />
        <div class="form-text">Upload an image of the product.</div>
      </div>

      <div class="d-grid gap-2">
        <button type="submit" class="btn btn-primary btn-lg">Create Product</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
/* Optional styles */
</style>
