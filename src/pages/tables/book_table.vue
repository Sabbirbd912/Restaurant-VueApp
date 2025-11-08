<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const tables = ref([]);

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `tables`;

onMounted(async () => {
  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    const data = await response.json();
    tables.value = data;
  } catch (err) {
    console.error('Fetch Error:', err);
  }
});
</script>

<template>
  <div class="container ps-4 mt-2">
    <h1 class="mb-3">Table List</h1>

    <div class="d-flex justify-content-end mb-3">
      <router-link to="/tables/create" class="btn btn-success">
        + New Table
      </router-link>
    </div>

    <div class="row">
      <div
        v-for="table in tables"
        :key="table.id"
        class="col-lg-4 col-md-6 mb-4"
      >
        <div class="card h-100 shadow-sm">
          <div
            class="card-header bg-secondary text-white d-flex justify-content-between"
          >
            <span><strong>{{ table.name }}</strong></span>
            <span>Seats: {{ table.seats }}</span>
          </div>
          <img
            :src="table.photo"
            alt="table photo"
            class="card-img-top"
            style="height: 180px; object-fit: cover"
          />
          <div class="card-body text-center">
            <span
              class="badge"
              :class="table.status === 0 ? 'bg-success' : 'bg-danger'"
            >
              {{ table.status === 0 ? 'Available' : 'Booked' }}
            </span>
            <br />
            <router-link
              :to="`/orders/create?table_id=${table.id}`"
              class="btn btn-sm mt-2"
              :class="table.status === 0 ? 'btn-primary' : 'btn-outline-secondary'"
            >
              {{ table.status === 0 ? 'Place Order' : 'Booked' }}
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div v-if="tables.length === 0" class="alert alert-info">
      No tables found.
    </div>
  </div>
</template>

<style scoped>
.card-header {
  font-size: 1.1rem;
}
.card-body .btn {
  min-width: 120px;
}
</style>
