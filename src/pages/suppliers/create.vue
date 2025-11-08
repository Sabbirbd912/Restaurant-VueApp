<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const name = ref('');
const qty = ref('');
const price = ref('');
const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';

const handleSubmit = async () => {
  const payload = {
    name: name.value,
    qty: qty.value,
    price: price.value,
  };

  try {
    const res = await fetch(`${baseUrl}raw_materials`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error('Failed to create raw material');

    const data = await res.json();
    console.log('Created:', data);

    // Redirect to index page
    router.push('/raw_materials');
  } catch (err) {
    console.error(err);
  }
};
</script>

<template>
  <div class="container mt-4">
    <h2>Create New Raw Material</h2>
    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label for="name" class="form-label">Name</label>
        <input id="name" v-model="name" type="text" class="form-control" required />
      </div>

      <div class="mb-3">
        <label for="qty" class="form-label">Quantity</label>
        <input id="qty" v-model="qty" type="number" class="form-control" required />
      </div>

      <div class="mb-3">
        <label for="price" class="form-label">Price</label>
        <input id="price" v-model="price" type="number" class="form-control" required />
      </div>

      <button type="submit" class="btn btn-primary">Save</button>
      <router-link to="/raw_materials" class="btn btn-secondary ms-2">Cancel</router-link>
    </form>
  </div>
</template>
