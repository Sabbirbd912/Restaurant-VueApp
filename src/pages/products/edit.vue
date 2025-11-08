<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const productId = route.params.id;

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';
const endpoint = `products/${productId}`;

const product = ref({
  id: productId,
  name: '',
  description: '',
  weight: '',
  photo: '',
  offer_price: '',
  regular_price: '',
  manufacturer_id: '',
  product_category_id: '',
  product_section_id: '',
  star: 0,
  offer_discount: 0,
  barcode: '',
});

const file = ref(null);
const successMessage = ref('');
const errorMessage = ref('');

onMounted(async () => {
  try {
    const res = await fetch(baseUrl + endpoint, {
      headers: {
        Accept: 'application/json',
      },
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || 'Product not found');
    product.value = { ...product.value, ...data.product };
  } catch (err) {
    errorMessage.value = 'Failed to fetch product: ' + err.message;
  }
});

function handleFile(event) {
  file.value = event.target.files[0];
}

async function submitProduct() {
  successMessage.value = '';
  errorMessage.value = '';

  const formData = new FormData();

  for (const key in product.value) {
    if (key !== 'photo') {
      formData.append(key, product.value[key]);
    }
  }

  formData.append('product_type_id', 1);
  formData.append('is_featured', 0);
  formData.append('is_brand', 0);
  formData.append('uom_id', 1);
  formData.append('_method', 'PUT');

  if (file.value) {
    formData.append('photo', file.value);
  }

  try {
    const res = await fetch(baseUrl + endpoint, {
      method: 'POST',
      body: formData,
    });

    const result = await res.json();

    if (res.ok) {
      successMessage.value = 'Product updated successfully! Redirecting...';
      // Wait 2 seconds then redirect
      setTimeout(() => {
        router.push('/products'); // change to your product list route
      }, 2000);
    } else {
      errorMessage.value = result.message || 'Update failed.';
    }
  } catch (err) {
    errorMessage.value = 'Error: ' + err.message;
  }
}
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4">Edit Product</h2>

    <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>
    <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>

    <form @submit.prevent="submitProduct">
      <div class="mb-3">
        <label>Name</label>
        <input v-model="product.name" type="text" class="form-control" required />
      </div>

      <div class="mb-3">
        <label>Description</label>
        <textarea v-model="product.description" class="form-control"></textarea>
      </div>

      <div class="mb-3">
        <label>Weight</label>
        <input v-model="product.weight" type="text" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Offer Price</label>
        <input v-model="product.offer_price" type="number" class="form-control" required />
      </div>

      <div class="mb-3">
        <label>Regular Price</label>
        <input v-model="product.regular_price" type="number" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Manufacturer ID</label>
        <input v-model="product.manufacturer_id" type="number" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Category ID</label>
        <input v-model="product.product_category_id" type="number" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Section ID</label>
        <input v-model="product.product_section_id" type="number" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Star (0-5)</label>
        <input v-model="product.star" type="number" class="form-control" min="0" max="5" />
      </div>

      <div class="mb-3">
        <label>Offer Discount (%)</label>
        <input v-model="product.offer_discount" type="number" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Barcode</label>
        <input v-model="product.barcode" type="text" class="form-control" />
      </div>

      <div class="mb-3">
        <label>Current Photo</label><br />
        <img
          v-if="product.photo"
          :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${product.photo}`"
          class="img-thumbnail"
          width="150"
        />
        <p v-else>No photo available</p>
      </div>

      <div class="mb-3">
        <label>Upload New Photo</label>
        <input @change="handleFile" type="file" class="form-control" />
      </div>

      <button type="submit" class="btn btn-primary">Update Product</button>
    </form>
  </div>
</template>

<style scoped>
.img-thumbnail {
  object-fit: cover;
  height: 150px;
}
</style>
