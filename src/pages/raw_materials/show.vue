<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const rawMaterial = ref(null);

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';

const fetchRawMaterial = async () => {
  try {
    const res = await fetch(`${baseUrl}raw_materials/${route.params.id}`);
    if (!res.ok) throw new Error('Failed to fetch raw material');
    const data = await res.json();
    rawMaterial.value = data.data || data;
  } catch (err) {
    console.error(err);
  }
};

const deleteRawMaterial = async () => {
  try {
    const res = await fetch(`${baseUrl}raw_materials/${route.params.id}`, {
      method: 'DELETE',
    });

    if (!res.ok) throw new Error('Failed to delete raw material');
    const data = await res.json();
    console.log('Deleted:', data);

    router.push('/raw_materials');
  } catch (err) {
    console.error(err);
  }
};

onMounted(fetchRawMaterial);
</script>

<template>
  <div class="container mt-4" v-if="rawMaterial">
    <h2>Delete Raw Material</h2>
    <p>Are you sure you want to delete the following raw material?</p>

    <ul class="list-group mb-3">
      <li class="list-group-item"><strong>Name:</strong> {{ rawMaterial.name }}</li>
      <li class="list-group-item"><strong>Quantity:</strong> {{ rawMaterial.qty }}</li>
      <li class="list-group-item"><strong>Price:</strong> {{ rawMaterial.price }}</li>
    </ul>

    <button @click="deleteRawMaterial" class="btn btn-danger">Yes, Delete</button>
    <router-link to="/raw_materials" class="btn btn-secondary ms-2">Cancel</router-link>
  </div>

  <div v-else class="text-center mt-5">
    <p>Loading...</p>
  </div>
</template>
