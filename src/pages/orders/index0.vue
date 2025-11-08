<script setup>
import { ref, onMounted } from 'vue';

const orders = ref([]);

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';
const endpoint = 'orders';

onMounted(async () => {
  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    orders.value = data; // সরাসরি অ্যারে সেট করলাম
    console.log(data);
  } catch (err) {
    console.error('Fetch Error:', err);
  }
});
</script>

<template>
  <div class="container mt-4">
    <h1>Manage Orders</h1>
    <router-link to="/orders/create" class="btn btn-primary mb-3">New Order</router-link>

    <table class="table table-striped table-bordered align-middle">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Date</th>
          <th>Customer ID</th>
          <th>Total</th>
          <th>Address</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in orders" :key="order.id">
          <td>{{ order.id }}</td>
          <td>{{ order.order_date }}</td>
          <td>{{ order.customer_id }}</td>  <!-- এখন customer_id দেখাচ্ছে -->
          <td>{{ order.order_total }}</td>
          <td>{{ order.shipping_address }}</td>
          <td>
            <div class="btn-group" role="group" aria-label="Order Actions">
              <router-link :to="`/orders/show/${order.id}`" class="btn btn-info btn-sm">View</router-link>
              <router-link :to="`/orders/edit/${order.id}`" class="btn btn-warning btn-sm">Edit</router-link>
              <router-link :to="`/orders/delete/${order.id}`" class="btn btn-danger btn-sm">Delete</router-link>
            </div>
          </td>
        </tr>
        <tr v-if="orders.length === 0">
          <td colspan="6" class="text-center">No orders found.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
