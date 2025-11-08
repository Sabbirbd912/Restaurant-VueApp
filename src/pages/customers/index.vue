<script setup>
import { ref, onMounted } from 'vue';

const customers = ref([]);

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `customers`;

onMounted(async () => {
  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    let c = await response.json();
    customers.value = c.customers;
    console.log(c.customers);
  } catch (err) {
    console.error('Fetch Error:', err);
    throw err;
  }
});
</script>

<template>
    <div class="container ps-4 mt-2">
        <h1 class="mb-3">Manage Customers</h1>

        <div class="d-flex justify-content-between align-items-center mb-3">
        <router-link to="/customers/create" class="btn btn-primary">
            New Customer
        </router-link>
        </div>

        <div v-if="customers.length > 0" class="table-responsive rounded-3">
            <table class="table table-striped align-middle">
                <thead class="table-dark">
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Photo</th>
                    <th scope="col">Name</th>
                    <th scope="col">Mobile</th>
                    <th scope="col">Email</th>
                    <th scope="col">Actions</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="customer in customers" :key="customer.id">
                    <td>{{ customer.id }}</td>
                    <td>
                    <img
                        :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${customer.photo}`"
                        alt="Customer Photo"
                        class="img-thumbnail"
                        style="width: 75px; height: 75px; object-fit: cover;"
                    />
                    </td>
                    <td>{{ customer.name }}</td>
                    <td>{{ customer.mobile }}</td>
                    <td>{{ customer.email }}</td>
                    <td>
                    <div class="btn-group" role="group" aria-label="Customer Actions">
                        <router-link
                        :to="`/customers/show/${customer.id}`"
                        class="btn btn-info btn-sm"
                        >
                        View
                        </router-link>
                        <router-link
                        :to="`/customers/edit/${customer.id}`"
                        class="btn btn-warning btn-sm"
                        >
                        Edit
                        </router-link>
                        <router-link
                        :to="`/customers/delete/${customer.id}`"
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
            No customers found.
        </div>
    </div>
</template>

<style scoped>
/* Optional: Add custom styles if needed, though Bootstrap handles most of it */
.img-thumbnail {
  border-radius: 0.025rem; /* Slightly round the corners of the image */
}
</style>