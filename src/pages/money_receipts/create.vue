<script setup>
import { ref, onMounted, toRaw, computed } from 'vue'

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`

const customers = ref([])
const products = ref([])
const items = ref([])

const customer_id = ref('')
const remark = ref('')
const receipt_total = ref(0)

const newItem = ref({
  id: '',
  qty: '',
  price: '',
  vat: '0',
  discount: '0'
})

const selectedProductName = computed(() => {
  const p = products.value.find(p => p.id === newItem.value.id)
  return p ? p.name : ''
})

onMounted(async () => {
  try {
    const [custRes, prodRes] = await Promise.all([
      fetch(`${baseUrl}customers`),
      fetch(`${baseUrl}products`)
    ])
    const custData = await custRes.json()
    const prodData = await prodRes.json()

    customers.value = custData.customers
    products.value = prodData.products
  } catch (err) {
    console.error('Fetch Error:', err)
  }
})

const addItem = () => {
  if (!newItem.value.id || !newItem.value.qty || !newItem.value.price) return

  items.value.push({
    product_id: newItem.value.id,
    name: selectedProductName.value,
    qty: Number(newItem.value.qty),
    price: Number(newItem.value.price),
    vat: Number(newItem.value.vat),
    discount: Number(newItem.value.discount)
  })

  newItem.value = { id: '', qty: '', price: '', vat: '0', discount: '0' }

  updateTotal()
}

const updateTotal = () => {
  receipt_total.value = items.value.reduce((sum, item) => {
    return sum + item.price * item.qty
  }, 0)
}

const submitReceipt = async () => {
  const payload = {
    customer_id: customer_id.value,
    receipt_total: receipt_total.value,
    remark: remark.value || 'N/A',
    discount: 0,
    vat: 0,
    items: toRaw(items.value)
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
      alert('Money receipt created successfully!')
      // optionally: router.push(`/money_receipts/${data.id}`)
    } else {
      alert('Failed to create money receipt.')
    }
  } catch (err) {
    console.error('Submit Error:', err)
    alert('Error creating receipt.')
  }
}
</script>

<template>
  <div class="receipt-form">
    <h2>Create Money Receipt</h2>

    <div class="form-grid">
      <label>Customer</label>
      <select v-model="customer_id">
        <option value="">Select</option>
        <option v-for="c in customers" :key="c.id" :value="c.id">
          {{ c.name }}
        </option>
      </select>

      <label>Remark</label>
      <textarea v-model="remark" rows="2"></textarea>
    </div>

    <h3>Add Products</h3>
    <div class="product-entry">
      <select v-model="newItem.id">
        <option value="">Select Product</option>
        <option v-for="p in products" :key="p.id" :value="p.id">
          {{ p.name }}
        </option>
      </select>
      <input type="number" v-model="newItem.qty" placeholder="Qty" />
      <input type="number" v-model="newItem.price" placeholder="Price" />
      <button @click="addItem">Add</button>
    </div>

    <table class="product-table">
      <thead>
        <tr>
          <th>Product</th>
          <th>Qty</th>
          <th>Price</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.product_id">
          <td>{{ item.name }}</td>
          <td>{{ item.qty }}</td>
          <td>{{ item.price }}</td>
          <td>{{ item.qty * item.price }}</td>
        </tr>
      </tbody>
    </table>

    <div class="summary">Total Amount: <strong>{{ receipt_total }}</strong></div>

    <div class="submit-area">
      <button @click="submitReceipt">Create Money-Receipt</button>
    </div>
  </div>
</template>

<style scoped>
.receipt-form {
  max-width: 800px;
  margin: auto;
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.05);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 15px;
  margin-bottom: 20px;
}

.product-entry {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 10px;
  margin-bottom: 15px;
}

input, select, textarea {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

button {
  padding: 8px 16px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background-color: #218838;
}

.product-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.product-table th, .product-table td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: center;
}

.summary {
  text-align: right;
  font-size: 1.2em;
  margin-bottom: 20px;
}

.submit-area {
  text-align: center;
}
</style>
