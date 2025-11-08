<script setup>
import { ref, onMounted } from 'vue';

const products = ref([]);

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `products`;

onMounted(async () => {
  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    let p = await response.json();
    products.value = p.products;
    console.log(p.products);
  } catch (err) {
    console.error('Fetch Error:', err);
    throw err;
  }
});
</script>

<template>
    <div class="container ps-4 mt-2">
        <h1 class="mb-3">Manage Products</h1>

        <div class="d-flex justify-content-between align-items-center mb-3">
        <router-link to="/products/create" class="btn btn-primary">
            New Product
        </router-link>
        </div>

        <div v-if="products.length > 0" class="table-responsive rounded-3">
            <table class="table table-striped align-middle">
                <thead class="table-dark">
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Photo</th>
                    <th scope="col">Name</th>
                    <th scope="col">Description</th>
                    <th scope="col">Weight</th>
                    <th scope="col">Actions</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="product in products" :key="product.id">
                    <td>{{ product.id }}</td>
                    <td>
                    <img
                        :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${product.photo}`"
                        alt="product Photo"
                        class="img-thumbnail"
                        style="width: 75px; height: 75px; object-fit: cover;"
                    />
                    </td>
                    <td>{{ product.name }}</td>
                    <td>{{ product.description }}</td>
                    <td>{{ product.weight }}</td>
                    <td>
                    <div class="btn-group" role="group" aria-label="Product Actions">
                        <router-link
                        :to="`/products/show/${product.id}`"
                        class="btn btn-info btn-sm"
                        >
                        View
                        </router-link>
                        <router-link
                        :to="`/products/edit/${product.id}`"
                        class="btn btn-warning btn-sm"
                        >
                        Edit
                        </router-link>
                        <router-link
                        :to="`/products/delete/${product.id}`"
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
            No Products found.
        </div>
    </div>
</template>

<style scoped>
/* Optional: Add custom styles if needed, though Bootstrap handles most of it */
.img-thumbnail {
  border-radius: 0.025rem; /* Slightly round the corners of the image */
}
</style>