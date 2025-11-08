<script setup>
import { ref, onMounted } from 'vue';

const purchases = ref([]);

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';

async function fetchPurchases() {
  const res = await fetch(`${baseUrl}purchases`);
  if (!res.ok) throw new Error('Failed to fetch purchases');
  const data = await res.json();
  // API থেকে আসা purchases অ্যারে সেট করা হচ্ছে
  purchases.value = data.purchases || [];
}

onMounted(async () => {
  try {
    await fetchPurchases();
  } catch (error) {
    console.error(error);
  }
});
</script>

<template>
  <div class="container mt-4">
    <h1>Manage Purchases</h1>

    <table class="table table-striped table-bordered align-middle">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Supplier ID</th>
          <th>Purchase Date</th>
          <th>Delivery Date</th>
          <th>Total</th>
          <th>Paid Amount</th>
          <th>Status ID</th>
          <th>Discount</th>
          <th>VAT</th>
          <th>Remark</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="purchase in purchases" :key="purchase.id">
          <td>{{ purchase.id }}</td>
          <td>{{ purchase.supplier_id }}</td>
          <td>{{ purchase.purchase_date }}</td>
          <td>{{ purchase.delivery_date }}</td>
          <td>{{ purchase.purchase_total }}</td>
          <td>{{ purchase.paid_amount }}</td>
          <td>{{ purchase.status_id }}</td>
          <td>{{ purchase.discount }}</td>
          <td>{{ purchase.vat }}</td>
          <td>{{ purchase.remark || '-' }}</td>
        </tr>
        <tr v-if="purchases.length === 0">
          <td colspan="10" class="text-center">No purchases found.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
