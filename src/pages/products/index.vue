<script setup>
import { ref, computed, onMounted } from 'vue';

const products = ref([]);
const searchTerm = ref('');
const currentPage = ref(1);
const itemsPerPage = 8;

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `products`;

const filteredProducts = computed(() => {
  return products.value.filter(product =>
    product.name.toLowerCase().includes(searchTerm.value.toLowerCase())
  );
});

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredProducts.value.slice(start, end);
});

const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / itemsPerPage)
);

function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
}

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

    <div class="d-flex justify-content-between flex-wrap gap-2 mb-3">
      <router-link to="/products/create" class="btn btn-primary">
        ➕ New Product
      </router-link>

      <input
        v-model="searchTerm"
        type="text"
        class="form-control w-auto"
        placeholder="🔍 Search products..."
      />
    </div>

    <div v-if="paginatedProducts.length > 0" class="row g-4">
      <div
        v-for="product in paginatedProducts"
        :key="product.id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <div class="card h-100 shadow-sm">
          <img
            :src="`http://sabbirbd.intelsofts.com/restaurant/public/img/${product.photo}`"
            class="card-img-top"
            alt="Product Photo"
            style="height: 180px; object-fit: cover;"
          />
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ product.name }}</h5>
            <p class="card-text small text-muted">{{ product.description }}</p>
            <p class="card-text">
              <strong>Weight:</strong> {{ product.weight }}
            </p>
            <div class="mt-auto d-flex justify-content-around">
              <router-link
                :to="`/products/show/${product.id}`"
                class="btn btn-light btn-sm icon-btn"
                title="View"
              >
                <i class="fas fa-eye text-primary"></i>
              </router-link>

              <router-link
                :to="`/products/edit/${product.id}`"
                class="btn btn-light btn-sm icon-btn"
                title="Edit"
              >
                <i class="fas fa-edit text-warning"></i>
              </router-link>

              <router-link
                :to="`/products/delete/${product.id}`"
                class="btn btn-light btn-sm icon-btn"
                title="Delete"
              >
                <i class="fas fa-trash-alt text-danger"></i>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="alert alert-info" role="alert">
      No matching products found.
    </div>

    <!-- Pagination -->
    <nav v-if="totalPages > 1" class="mt-4">
      <ul class="pagination justify-content-center">
        <li
          class="page-item"
          :class="{ disabled: currentPage === 1 }"
          @click="goToPage(currentPage - 1)"
        >
          <a class="page-link" href="#">Previous</a>
        </li>

        <li
          v-for="page in totalPages"
          :key="page"
          class="page-item"
          :class="{ active: currentPage === page }"
          @click="goToPage(page)"
        >
          <a class="page-link" href="#">{{ page }}</a>
        </li>

        <li
          class="page-item"
          :class="{ disabled: currentPage === totalPages }"
          @click="goToPage(currentPage + 1)"
        >
          <a class="page-link" href="#">Next</a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.card-title {
  font-size: 1.1rem;
  font-weight: 600;
}

.card-text {
  font-size: 0.9rem;
}

.card-img-top {
  border-bottom: 1px solid #ddd;
}

.icon-btn {
  border: none;
  transition: background-color 0.2s ease, transform 0.2s ease;
  padding: 6px 10px;
  border-radius: 6px;
}

.icon-btn:hover {
  background-color: #f0f0f0;
  transform: scale(1.15);
  cursor: pointer;
}
</style>
