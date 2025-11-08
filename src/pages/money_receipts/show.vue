<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const receiptId = route.params.id

const receipt = ref({})
const details = ref([])
const customers = ref([])
const products = ref([])

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`

onMounted(async () => {
  try {
    const [res, customerRes, productRes] = await Promise.all([
      fetch(`${baseUrl}money_receipts/${receiptId}`),
      fetch(`${baseUrl}customers`),
      fetch(`${baseUrl}products`)
    ])

    const receiptData = await res.json()
    const customerData = await customerRes.json()
    const productData = await productRes.json()

    receipt.value = receiptData
    details.value = receiptData.details || []
    customers.value = customerData.customers
    products.value = productData.products
  } catch (err) {
    console.error('Fetch Error:', err)
  }
})

const getCustomerName = (id) => {
  const customer = customers.value.find(c => c.id === id)
  return customer ? customer.name : 'Unknown'
}

const getProductName = (id) => {
  const product = products.value.find(p => p.id === id)
  return product ? product.name : 'Unknown'
}

const formatCurrency = (value) => {
  return Number(value).toFixed(2) + ' ৳'
}
</script>

<template>
  <div class="receipt-container">
    <div class="receipt-header">
      <h2>🧾 Money Receipt</h2>
      <span>#{{ receipt.id }}</span>
    </div>

    <div class="receipt-info">
      <p><strong>Customer:</strong> {{ getCustomerName(receipt.customer_id) }}</p>
      <p><strong>Remark:</strong> {{ receipt.remark || '—' }}</p>
    </div>

    <table class="receipt-table">
      <thead>
        <tr>
          <th>Food Items</th>
          <th>Qty</th>
          <th>Unit Price</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in details" :key="item.id">
          <td>{{ getProductName(item.product_id) }}</td>
          <td>{{ item.qty }}</td>
          <td>{{ formatCurrency(item.price) }}</td>
          <td>{{ formatCurrency(item.qty * item.price) }}</td>
        </tr>
      </tbody>
    </table>

    <div class="receipt-total">
      Total Paid: <span>{{ formatCurrency(receipt.receipt_total) }}</span>
    </div>
  </div>
</template>

<style scoped>
.receipt-container {
  background-color: #fff;
  min-width: 800px;
  margin: auto;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.1);
  font-family: 'Segoe UI', sans-serif;
}

.receipt-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #ccc;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.receipt-header h2 {
  margin: 0;
  color: #2c3e50;
}

.receipt-info {
  margin-bottom: 20px;
  color: #555;
}

.receipt-info p {
  margin: 6px 0;
}

.receipt-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.receipt-table th,
.receipt-table td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: left;
}

.receipt-table th {
  background-color: #f0f0f0;
  color: #333;
}

.receipt-total {
  text-align: right;
  font-weight: bold;
  font-size: 1.2em;
  color: #2c3e50;
}
</style>
