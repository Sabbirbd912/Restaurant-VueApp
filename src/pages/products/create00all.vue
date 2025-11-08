<template>
  <div class="container mt-4">
    <h2 class="mb-4">Add New Product</h2>

    <form @submit.prevent="handleSubmit" enctype="multipart/form-data">
      <div class="mb-3">
        <label class="form-label">Product Name</label>
        <input v-model="form.name" type="text" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">Offer Price</label>
        <input v-model="form.offer_price" type="number" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">Manufacturer ID</label>
        <input v-model="form.manufacturer_id" type="number" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">Description</label>
        <textarea v-model="form.description" class="form-control"></textarea>
      </div>

      <div class="mb-3">
        <label class="form-label">Product Photo</label>
        <input @change="handleFileUpload" type="file" class="form-control">
      </div>

      <div class="mb-3">
        <label class="form-label">Product Category ID</label>
        <input v-model="form.product_category_id" type="number" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">Product Section ID</label>
        <input v-model="form.product_section_id" type="number" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">Weight</label>
        <input v-model="form.weight" type="text" class="form-control">
      </div>

      <div class="mb-3">
        <label class="form-label">Barcode</label>
        <input v-model="form.barcode" type="text" class="form-control">
      </div>

      <div class="mb-3">
        <label class="form-label">Star (0-5)</label>
        <input v-model="form.star" type="number" class="form-control">
      </div>

      <button type="submit" class="btn btn-primary">Save Product</button>
    </form>

    <div v-if="message" class="alert alert-success mt-3">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const form = ref({
  name: '',
  offer_price: '',
  manufacturer_id: '',
  regular_price: '',
  description: '',
  photo: null,
  product_category_id: '',
  product_section_id: '',
  product_type_id: 1,
  is_featured: 0,
  star: 0,
  is_brand: 0,
  offer_discount: 0,
  uom_id: 1,
  weight: '',
  barcode: ''
});

const message = ref('');

const handleFileUpload = (event) => {
  form.value.photo = event.target.files[0];
};

const handleSubmit = async () => {
  const formData = new FormData();

  for (let key in form.value) {
    formData.append(key, form.value[key]);
  }

  try {
    const response = await fetch('http://sabbirbd.intelsofts.com/restaurant/public/api/products', {
      method: 'POST',
      body: formData
    });

    const result = await response.json();

    if (result.success) {
      message.value = 'Product added successfully!';
      form.value = {}; // Clear form
    } else {
      alert('Error saving product');
    }
  } catch (err) {
    console.error(err);
    alert('Something went wrong');
  }
};
</script>
