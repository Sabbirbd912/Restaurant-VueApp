<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const orderId = route.params.id

const order = ref({})
const customer = ref({})

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`
const endpoint = `orders/${orderId}`

async function handleDelete() {
  if (confirm("Are you sure you want to delete this order?")) {
    try {
      const response = await fetch(`${baseUrl}${endpoint}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      })

      if (!response.ok) {
        const errMsg = await response.text()
        console.error('Server error:', errMsg)
        alert('Failed to delete the order.')
        return
      }

      alert('Order deleted successfully.')
      router.push('/orders')

    } catch (err) {
      console.error('Delete Error:', err)
      alert('Something went wrong during deletion.')
    }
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
    })

    const c = await response.json()
    order.value = c.order
    customer.value = c.customer
  } catch (err) {
    console.error('Fetch Error:', err)
    alert('Could not load order data.')
  }
})
</script>

<template>
  <div class="delete-container">
    <h1>Delete Confirmation</h1>
    <router-link to="/orders">← Back to Orders</router-link>

    <h4>Are you sure you want to delete this order?</h4>
    <p><strong>Order ID:</strong> {{ order.id }}</p>
    <p><strong>Order Total:</strong> {{ order.order_total }}</p>
    <p><strong>Customer:</strong> {{ customer.name }}</p>

    <input
      type="button"
      class="delete-button"
      @click="handleDelete"
      value="Delete"
    />
  </div>
</template>

<style scoped>
.delete-container {
  padding: 20px;
  background-color: #fff;
  max-width: 500px;
  margin: 40px auto;
  border: 1px solid #ddd;
  border-radius: 10px;
  text-align: left;
}

.delete-button {
  margin-top: 10px;
  background-color: #e74c3c;
  color: #fff;
  border: none;
  padding: 10px 20px;
  font-weight: bold;
  border-radius: 5px;
  cursor: pointer;
}

.delete-button:hover {
  background-color: #c0392b;
}
</style>
