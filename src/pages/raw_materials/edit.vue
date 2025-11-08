<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const name = ref('');
const qty = ref('');
const price = ref('');
const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';

const fetchRawMaterial = async () => {
  try {
    const res = await fetch(`${baseUrl}raw_materials/${route.params.id}`);
    if (!res.ok) throw new Error('Failed to fetch raw material');
    const data = await res.json();
    const raw = data.data || data;

    name.value = raw.name;
    qty.value = raw.qty;
    price.value = raw.price;
  } catch (err) {
    console.error(err);
  }
};

const updateRawMaterial = async () => {
  try {
    const res = await fetch(`${baseUrl}raw_materials/${route.params.id}`, {
      method: 'PUT', // or 'PATCH'
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name.value,
        qty: qty.value,
        price: price.value,
      }),
    });

    if (!res.ok) throw new Error('Failed to update raw material');

    const result = await res.json();
    console.log('Updated:', result);

    router.push('/raw_materials');
  } catch (err) {
    console.error(err);
  }
};

onMounted(fetchRawMaterial);
</script>

<template>
  <div class="container mt-4">
    <h2>Edit Raw Material</h2>
    <form @submit.prevent="updateRawMaterial">
      <div class="mb-3">
        <label for="name" class="form-label">Name</label>
        <input v-model="name" type="text" class="form-control" id="name" required />
      </div>

      <div class="mb-3">
        <label for="qty" class="form-label">Quantity</label>
        <input v-model="qty" type="number" class="form-control" id="qty" required />
      </div>

      <div class="mb-3">
        <label for="price" class="form-label">Price</label>
        <input v-model="price" type="number" class="form-control" id="price" required />
      </div>

      <button type="submit" class="btn btn-primary">Update</button>
      <router-link to="/raw_materials" class="btn btn-secondary ms-2">Cancel</router-link>
    </form>
  </div>
</template>
