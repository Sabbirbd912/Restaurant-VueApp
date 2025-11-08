<script setup>
import { ref, onMounted } from 'vue';

const orders = ref([]);
const customers = ref([]);

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';

async function fetchOrders() {
  const res = await fetch(`${baseUrl}orders`);
  if (!res.ok) throw new Error('Failed to fetch orders');
  return await res.json();
}

async function fetchCustomers() {
  const res = await fetch(`${baseUrl}customers`);
  if (!res.ok) throw new Error('Failed to fetch customers');
  return await res.json();
}

onMounted(async () => {
  try {
    // দুইটি API কল একসাথে নিয়ে আসা
    const [orderData, customerData] = await Promise.all([
      fetchOrders(),
      fetchCustomers(),
    ]);

    // orders.value = orderData;
    orders.value = orderData.reverse();
    customers.value = customerData.customers || customerData;  // API রেসপন্স অনুযায়ী ঠিক করো

  } catch (error) {
    console.error(error);
  }
});

// customer_id দিয়ে customer নাম খোঁজার ফাংশন
function getCustomerName(id) {
  const customer = customers.value.find(c => c.id === id);
  return customer ? customer.name : 'Unknown';
}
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
          <th>Customer</th>
          <th>Total</th>
          <th>Address</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in orders" :key="order.id">
          <td>{{ order.id }}</td>
          <td>{{ order.order_date }}</td>
          <td>{{ getCustomerName(order.customer_id) }}</td> <!-- এখানে নাম দেখাচ্ছে -->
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
