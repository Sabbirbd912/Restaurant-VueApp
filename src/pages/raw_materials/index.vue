<script setup>
import { ref, onMounted } from 'vue';

const rawMaterials = ref([]);

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';

async function fetchRawMaterials() {
  const res = await fetch(`${baseUrl}raw_materials`);
  if (!res.ok) throw new Error('Failed to fetch raw materials');
  const data = await res.json();
  return data.data || [];
}

onMounted(async () => {
  try {
    const materials = await fetchRawMaterials();
    rawMaterials.value = materials;
  } catch (error) {
    console.error(error);
  }
});
</script>

<template>
  <div class="container mt-4">
    <h1>Raw Materials</h1>
    <router-link to="/raw_materials/create" class="btn btn-primary mb-3">New Raw Material</router-link>

    <table class="table table-striped table-bordered align-middle">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Quantity</th>
          <th>Price</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in rawMaterials" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.qty }}</td>
          <td>{{ item.price }}</td>
          <td>{{ new Date(item.created_at).toLocaleDateString() }}</td>
          <td>
            <div class="btn-group" role="group" aria-label="Actions">
              <router-link :to="`/raw_materials/show/${item.id}`" class="btn btn-info btn-sm">View</router-link>
              <router-link :to="`/raw_materials/edit/${item.id}`" class="btn btn-warning btn-sm">Edit</router-link>
              <router-link :to="`/raw_materials/delete/${item.id}`" class="btn btn-danger btn-sm">Delete</router-link>
            </div>
          </td>
        </tr>
        <tr v-if="rawMaterials.length === 0">
          <td colspan="6" class="text-center">No raw materials found.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
