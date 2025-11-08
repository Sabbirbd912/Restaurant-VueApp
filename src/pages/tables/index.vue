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
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' }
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
    <h1 class="mb-3">Manage Tables</h1>

    <div class="d-flex justify-content-between align-items-center mb-3">
      <router-link to="/tables/create" class="btn btn-primary">
        New Table
      </router-link>
    </div>

    <div v-if="tables.length > 0" class="table-responsive rounded-3">
      <table class="table table-striped align-middle">
        <thead class="table-dark">
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Photo</th>
            <th scope="col">Name</th>
            <th scope="col">Seats</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="table in tables" :key="table.id">
            <td>{{ table.id }}</td>
            <td>
              <img
                :src="table.photo"
                alt="table photo"
                class="img-thumbnail"
                style="width: 75px; height: 75px; object-fit: cover;"
              />
            </td>
            <td>{{ table.name }}</td>
            <td>{{ table.seats }}</td>
            <td>
              <span
                class="badge"
                :class="table.status === 0 ? 'bg-success' : 'bg-danger'"
              >
                {{ table.status === 0 ? 'Available' : 'Booked' }}
              </span>
            </td>
            <td>
              <div class="btn-group" role="group" aria-label="Table Actions">
                <router-link
                  :to="`/tables/show/${table.id}`"
                  class="btn btn-info btn-sm"
                >
                  View
                </router-link>
                <router-link
                  :to="`/tables/edit/${table.id}`"
                  class="btn btn-warning btn-sm"
                >
                  Edit
                </router-link>
                <router-link
                  :to="`/tables/delete/${table.id}`"
                  class="btn btn-danger btn-sm"
                >
                  Delete
                </router-link>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="alert alert-info" role="alert">
      No Tables found.
    </div>
  </div>
</template>

<style scoped>
.img-thumbnail {
  border-radius: 0.025rem;
}
</style>