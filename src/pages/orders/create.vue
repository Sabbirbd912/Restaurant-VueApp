<script setup>
import { ref, onMounted, toRaw, computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute(); // ⬅️ get route query
const table_id = ref(route.query.table_id || 8); // Default to 0 if not passed

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `orders`;
const endpoint2 = `customers`;
const endpoint3 = `products`;

const customer_id = ref('');
const order_date = ref('');
const shipping_address = ref('');
const remark = ref('');
const order_total = ref(0);

const customers = ref([]);
const products = ref([]);

const items = ref([]);
const newItem = ref({ id: '', name: '', qty: '', price: '', vat: '0', discount: '0' });

const selectedText = computed(() => {
  const selected = products.value.find(p => p.id === newItem.value.id);
  return selected ? selected.name : '';
});

onMounted(async () => {
  try {
    const [res1, res2] = await Promise.all([
      fetch(`${baseUrl}${endpoint2}`),
      fetch(`${baseUrl}${endpoint3}`)
    ]);

    const r1 = await res1.json();
    const r2 = await res2.json();

    customers.value = r1.customers;
    products.value = r2.products;
  } catch (err) {
    console.error('Fetch Error:', err);
  }
});

const addItem = () => {
  items.value.push({
    product_id: newItem.value.id,
    name: selectedText.value,
    qty: newItem.value.qty,
    price: newItem.value.price,
    vat: newItem.value.vat,
    discount: newItem.value.discount
  });

  order_total.value = items.value.reduce((total, item) => {
    return total + (item.price * item.qty || 0);
  }, 0);
};

const submitOrder = async () => {
  const jsonData = {
    customer_id: customer_id.value,
    order_date: order_date.value,
    delivery_date: order_date.value,
    shipping_address: shipping_address.value,
    order_total: order_total.value,
    paid_amount: order_total.value,
    status_id: 1,
    remark: remark.value || 'Na',
    table_id: table_id.value, // ✅ include table_id
    items: toRaw(items.value)
  };

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(jsonData)
    });

    const res = await response.json();
    console.log('Order Saved:', res);
    alert('Order created successfully!');
  } catch (error) {
    console.error('Order submission failed:', error);
    alert('Order submission failed!');
  }
};
</script>

<template>
  <div class="order-card">
    <div class="order-title">
      <h2>Create Order</h2>
      <small v-if="table_id">🪑 Table ID: {{ table_id }}</small>
    </div>

    <div class="order-form">
      <div class="form-group">
        <label>Customer</label>
        <select v-model="customer_id">
          <option v-for="customer in customers" :key="customer.id" :value="customer.id">
            {{ customer.name }}
          </option>
        </select>
      </div>

      <div class="form-group">
        <label>Order Date</label>
        <input type="date" v-model="order_date" />
      </div>

      <div class="form-group">
        <label>Shipping Address</label>
        <textarea v-model="shipping_address" rows="2"></textarea>
      </div>
    </div>

    <div class="product-entry">
      <select v-model="newItem.id">
        <option v-for="product in products" :key="product.id" :value="product.id">
          {{ product.name }}
        </option>
      </select>
      <input type="text" v-model="newItem.qty" placeholder="Qty" />
      <input type="text" v-model="newItem.price" placeholder="Price" />
      <button class="btn-add" @click="addItem">Add</button>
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
        <tr v-for="item in items" :key="item.id">
          <td>{{ item.id }} - {{ item.name }}</td>
          <td>{{ item.qty }}</td>
          <td>{{ item.price }}</td>
          <td>{{ item.qty * item.price }}</td>
        </tr>
      </tbody>
    </table>

    <div class="summary">
      Total: <strong>{{ order_total }}</strong>
    </div>

    <div class="submit-area">
      <button class="btn-submit" @click="submitOrder">Create Order</button>
    </div>
  </div>
</template>

<style scoped>
.order-card {
  width: 100%; /* 🖥 Full width desktop */
  background: #fdfdfd;
  margin: 20px auto;
  padding: 25px;
  border-radius: 12px;
  border: 1px solid #e3e3e3;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.order-title {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 20px;
}

.order-title h2 {
  font-size: 1.5rem;
  margin: 0;
}

.order-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 5px;
  font-weight: 500;
  font-size: 0.9rem;
}

select,
input[type='text'],
input[type='date'],
textarea {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 0.95rem;
  width: 100%;
}

textarea {
  resize: vertical;
}

.product-entry {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 10px;
  margin-bottom: 15px;
}

.btn-add {
  background-color: #28a745;
  color: white;
  padding: 7px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.btn-add:hover {
  background-color: #218838;
}

.product-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.product-table th,
.product-table td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: center;
  font-size: 0.95rem;
}

.product-table th {
  background-color: #f7f7f7;
  font-weight: 600;
}

.summary {
  text-align: right;
  font-size: 1.1rem;
  margin-bottom: 20px;
}

.submit-area {
  text-align: center;
}

.btn-submit {
  background-color: #007bff;
  color: white;
  padding: 10px 25px;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
}

.btn-submit:hover {
  background-color: #0056b3;
}

/* Mobile responsiveness */
@media (max-width: 768px) {
  .order-title {
    flex-direction: column;
    align-items: flex-start;
  }

  .product-entry {
    grid-template-columns: 1fr;
  }

  .submit-area {
    text-align: left;
  }
}
</style>