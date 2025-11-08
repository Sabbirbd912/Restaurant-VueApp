<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const orderId = route.params.id

// Reactive references
const order = ref({})
const details = ref([])
const customers = ref([])
const products = ref([])

const baseUrl = 'http://sabbirbd.intelsofts.com/restaurant/public/api/'

// Fetch order, customers, and products on load
onMounted(async () => {
  try {
    const [orderRes, customerRes, productRes] = await Promise.all([
      fetch(`${baseUrl}orders/${orderId}`),
      fetch(`${baseUrl}customers`),
      fetch(`${baseUrl}products`)
    ])

    const orderData = await orderRes.json()
    const customerData = await customerRes.json()
    const productData = await productRes.json()

    order.value = orderData
    details.value = orderData.order_details || []
    customers.value = customerData.customers || []
    products.value = productData.products || []
  } catch (err) {
    console.error('Fetch error:', err)
  }
})

// Get customer name by ID
const getCustomerName = (id) => {
  const customer = customers.value.find(c => c.id === id)
  return customer ? customer.name : 'Unknown'
}

// Get product name by ID
const getProductName = (id) => {
  const product = products.value.find(p => p.id === id)
  return product ? product.name : 'Unknown'
}

// Create Money Receipt from this Order
const createMoneyReceipt = async () => {
  const payload = {
    customer_id: order.value.customer_id,
    receipt_total: order.value.order_total,
    remark: "Paid in full",
    discount: 0,
    vat: 0,
    items: details.value.map(item => ({
      product_id: item.product_id,
      price: item.price,
      qty: item.qty,
      vat: 0,
      discount: 0
    }))
  }

  try {
    const res = await fetch(`${baseUrl}money_receipts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    })

    const data = await res.json()

    if (data.success) {
      alert("Money receipt created successfully.")
      // If receipt ID is returned, redirect to that page
      if (data.id) {
        router.push(`/money_receipts/${data.id}`)
      }
    } else {
      alert("Failed to create receipt.")
    }
  } catch (err) {
    console.error("Error creating receipt:", err)
  }
}
</script>

<template>
  <div class="order-container">
    <div class="order-header">
      <h2>Order Invoice</h2>
      <span>Order ID: {{ order.id }}</span>
    </div>

    <div class="order-info">
      <p><strong>Customer Name:</strong> {{ getCustomerName(order.customer_id) }}</p>
      <p><strong>Order Date:</strong> {{ order.order_date }}</p>
      <p><strong>Shipping Address:</strong> {{ order.shipping_address }}</p>
    </div>

    <table class="order-table">
      <thead>
        <tr>
          <th>Product Name</th>
          <th>Qty</th>
          <th>Unit Price</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="detail in details" :key="detail.id">
          <td>{{ getProductName(detail.product_id) }}</td>
          <td>{{ detail.qty }}</td>
          <td>{{ detail.price }}</td>
          <td>{{ detail.qty * detail.price }}</td>
        </tr>
      </tbody>
    </table>

    <div class="order-total">
      Total Amount: {{ order.order_total }}
    </div>

    <div class="text-end mt-4">
      <button class="btn btn-success" @click="createMoneyReceipt">
        ➕ Create Money Receipt
      </button>
    </div>
  </div>
</template>

<style scoped>
.order-container {
  background-color: #fff;
  width: 100%;
  margin: auto;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #ddd;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.order-header h2 {
  margin: 0;
  color: #333;
}

.order-info {
  margin-bottom: 20px;
}

.order-info p {
  margin: 5px 0;
  color: #555;
}

.order-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.order-table th,
.order-table td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: left;
}

.order-table th {
  background-color: #f8f8f8;
}

.order-total {
  text-align: right;
  font-weight: bold;
  font-size: 1.1em;
  margin-top: 10px;
}
</style>
