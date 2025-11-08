<script setup>
import { ref, onMounted } from 'vue';

const suppliers = ref([]);

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';

const fetchSuppliers = async () => {
  try {
    const res = await fetch(`${baseUrl}suppliers`);
    if (!res.ok) throw new Error('Failed to fetch suppliers');
    const data = await res.json();
    suppliers.value = data; // No "data" wrapper — it's a plain array
  } catch (err) {
    console.error(err);
  }
};

onMounted(fetchSuppliers);
</script>

<template>
  <div class="container mt-4">
    <h1>Suppliers</h1>
    <router-link to="/suppliers/create" class="btn btn-primary mb-3">New Supplier</router-link>

    <table class="table table-striped table-bordered align-middle">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Photo</th>
          <th>Name</th>
          <th>Mobile</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="supplier in suppliers" :key="supplier.id">
          <td>{{ supplier.id }}</td>
          <td>
            <img
              :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${supplier.photo}`"
              alt="Supplier Photo"
              width="60"
              height="60"
              style="object-fit: cover; border-radius: 6px;"
              v-if="supplier.photo"
            />
          </td>
          <td>{{ supplier.name }}</td>
          <td>{{ supplier.mobile }}</td>
          <td>{{ supplier.email }}</td>
          <td>
            <div class="btn-group" role="group" aria-label="Actions">
              <router-link :to="`/suppliers/show/${supplier.id}`" class="btn btn-info btn-sm">View</router-link>
              <router-link :to="`/suppliers/edit/${supplier.id}`" class="btn btn-warning btn-sm">Edit</router-link>
              <router-link :to="`/suppliers/delete/${supplier.id}`" class="btn btn-danger btn-sm">Delete</router-link>
            </div>
          </td>
        </tr>
        <tr v-if="suppliers.length === 0">
          <td colspan="6" class="text-center">No suppliers found.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
