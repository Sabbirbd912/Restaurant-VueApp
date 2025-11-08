<script setup>
import { ref, onMounted } from 'vue';

const moneyReceipts = ref([]);
const customers = ref([]);

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/';

async function fetchMoneyReceipts() {
  const res = await fetch(`${baseUrl}money_receipts`);
  if (!res.ok) throw new Error('Failed to fetch money receipts');
  const data = await res.json();
  return data.money_receipts || data;
}

async function fetchCustomers() {
  const res = await fetch(`${baseUrl}customers`);
  if (!res.ok) throw new Error('Failed to fetch customers');
  return await res.json();
}

onMounted(async () => {
  try {
    const [receiptData, customerData] = await Promise.all([
      fetchMoneyReceipts(),
      fetchCustomers(),
    ]);

    // moneyReceipts.value = receiptData;
    moneyReceipts.value = receiptData.reverse();
    customers.value = customerData.customers || customerData;

  } catch (error) {
    console.error(error);
  }
});

// customer_id দিয়ে নাম বের করার ফাংশন
function getCustomerName(id) {
  const customer = customers.value.find(c => c.id === id);
  return customer ? customer.name : 'Unknown';
}
</script>

<template>
  <div class="container mt-4">
    <h1>Money Receipts</h1>
    <router-link to="/money-receipts/create" class="btn btn-primary mb-3">New Receipt</router-link>

    <table class="table table-striped table-bordered align-middle">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Date</th>
          <th>Customer</th>
          <th>Total</th>
          <th>Remark</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="receipt in moneyReceipts" :key="receipt.id">
          <td>{{ receipt.id }}</td>
          <td>{{ new Date(receipt.created_at).toLocaleDateString() }}</td>
          <td>{{ getCustomerName(receipt.customer_id) }}</td>
          <td>{{ receipt.receipt_total }}</td>
          <td>{{ receipt.remark || '-' }}</td>
          <td>
            <div class="btn-group" role="group" aria-label="Actions">
              <router-link :to="`/money_receipts/show/${receipt.id}`" class="btn btn-info btn-sm">View</router-link>
              <router-link :to="`/money_receipts/edit/${receipt.id}`" class="btn btn-warning btn-sm">Edit</router-link>
              <router-link :to="`/money_receipts/delete/${receipt.id}`" class="btn btn-danger btn-sm">Delete</router-link>
            </div>
          </td>
        </tr>
        <tr v-if="moneyReceipts.length === 0">
          <td colspan="6" class="text-center">No receipts found.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
