<script setup>
import { ref, onMounted, toRaw, computed, watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const table_id = ref(route.query.table_id || 1);

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;

const customer_id = ref('');
const order_date = ref('');
const shipping_address = ref('');
const remark = ref('');
const order_total = ref(0);
const vat = ref(0);
const discount = ref(0);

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
      fetch(`${baseUrl}customers`),
      fetch(`${baseUrl}products`)
    ]);

    const r1 = await res1.json();
    const r2 = await res2.json();

    customers.value = r1.customers;
    products.value = r2.products;
  } catch (err) {
    console.error('Fetch Error:', err);
  }
});

watch(customer_id, (newVal) => {
  const selected = customers.value.find(c => c.id === newVal);
  if (selected) {
    shipping_address.value = selected.address || '';
  }
});

function getProductPrice(p) {
  return p.price || p.unit_price || p.selling_price || 0;
}

watch(() => newItem.value.id, (newId) => {
  const selected = products.value.find(p => p.id === newId);
  if (selected) {
    newItem.value.price = getProductPrice(selected);
  }
});

const addItem = () => {
  const item = {
    product_id: newItem.value.id,
    name: selectedText.value,
    qty: parseInt(newItem.value.qty),
    price: parseFloat(newItem.value.price),
    vat: parseFloat(newItem.value.vat),
    discount: parseFloat(newItem.value.discount)
  };

  items.value.push(item);

  order_total.value = items.value.reduce((total, item) => {
    return total + item.price * item.qty;
  }, 0);

  newItem.value = { id: '', name: '', qty: '', price: '', vat: '0', discount: '0' };
};

const submitOrder = async () => {
  const jsonData = {
    customer_id: customer_id.value,
    order_date: order_date.value,
    delivery_date: order_date.value,
    shipping_address: shipping_address.value,
    order_total: order_total.value,
    paid_amount: order_total.value,
    remark: remark.value || 'Na',
    status_id: 1,
    discount: discount.value,
    vat: vat.value,
    table_id: table_id.value,
    items: toRaw(items.value)
  };

  try {
    const res = await fetch(`${baseUrl}orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(jsonData)
    });

    const data = await res.json();
    console.log('Order Saved:', data);
    alert('✅ Order created successfully!');
  } catch (err) {
    console.error('❌ Order submission failed:', err);
    alert('❌ Order submission failed!');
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

      <div class="form-group">
        <label>Remark</label>
        <textarea v-model="remark" rows="2"></textarea>
      </div>

      <div class="form-group">
        <label>Overall VAT</label>
        <input type="number" v-model="vat" />
      </div>

      <div class="form-group">
        <label>Overall Discount</label>
        <input type="number" v-model="discount" />
      </div>
    </div>

    <div class="product-entry">
      <select v-model="newItem.id">
        <option v-for="product in products" :key="product.id" :value="product.id">
          {{ product.name }}
        </option>
      </select>
      <input type="number" v-model="newItem.qty" placeholder="Qty" />
      <input type="number" v-model="newItem.price" placeholder="Price" />
      <input type="number" v-model="newItem.vat" placeholder="VAT" />
      <input type="number" v-model="newItem.discount" placeholder="Discount" />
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
        <tr v-for="item in items" :key="item.product_id">
          <td>{{ item.name }}</td>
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
  max-width: 900px;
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
.order-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
}
.form-group {
  display: flex;
  flex-direction: column;
}
select,
input,
textarea {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 0.95rem;
}
.product-entry {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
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
}
.summary {
  text-align: right;
  font-size: 1.1rem;
  margin-bottom: 20px;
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
</style>
