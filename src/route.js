import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from './components/Dashboard.vue'

import Customer from './pages/customers/index.vue'
import ShowCustomer from './pages/customers/show.vue'
import CreateCustomer from './pages/customers/create.vue'
import EditCustomer from './pages/customers/edit.vue'
import DeleteCustomer from './pages/customers/delete.vue'

import Products from './pages/products/index.vue'
import CreateProduct from './pages/products/create.vue'
import ShowProduct from './pages/products/show.vue'
import EditProduct from './pages/products/edit.vue'
import DeleteProduct from './pages/products/delete.vue'

import Tables from './pages/tables/index.vue'
import CreateTable from './pages/tables/create.vue'
import ShowTable from './pages/tables/show.vue'
import EditTable from './pages/tables/edit.vue'
import DeleteTable from './pages/tables/delete.vue'
import BookTable from './pages/tables/book_table.vue'

import Orders from './pages/orders/index.vue'
import ShowOrder from './pages/orders/show.vue'
import CreateOrder from './pages/orders/create.vue'
import DeleteOrder from './pages/orders/delete.vue'

import MoneyReceipts from './pages/money_receipts/index.vue'
import CreateMoneyReceipt from './pages/money_receipts/create.vue'
import ShowMoneyReceipt from './pages/money_receipts/show.vue'
import EditMoneyReceipt from './pages/money_receipts/edit.vue'
import DeleteMoneyReceipt from './pages/money_receipts/delete.vue'

import RawMaterials from './pages/raw_materials/index.vue'
import CreateRawMaterial from './pages/raw_materials/create.vue'
import ShowRawMaterial from './pages/raw_materials/show.vue'
import EditRawMaterial from './pages/raw_materials/edit.vue'
import DeleteRawMaterial from './pages/raw_materials/delete.vue'

import Purchases from './pages/purchases/index.vue'

import Suppliers from './pages/suppliers/index.vue'
import CreateSupplier from './pages/suppliers/create.vue'
import ShowSupplier from './pages/suppliers/show.vue'
import EditSupplier from './pages/suppliers/edit.vue'
import DeleteSupplier from './pages/suppliers/delete.vue'



const routes = [
  { path:'/', component: Dashboard },

  { path:'/customers',component:Customer},
  { path:'/customers/create',component:CreateCustomer},
  { path:'/customers/show/:id',component:ShowCustomer},
  { path:'/customers/edit/:id',component:EditCustomer},
  { path:'/customers/delete/:id',component:DeleteCustomer},

  { path:'/products',component:Products},
  { path:'/products/create',component:CreateProduct},
  { path:'/products/show/:id',component:ShowProduct},
  { path:'/products/edit/:id',component:EditProduct},
  { path:'/products/delete/:id',component:DeleteProduct},

  { path:'/tables',component:Tables},
  { path:'/tables/create',component:CreateTable},
  { path:'/tables/show/:id',component:ShowTable},
  { path:'/tables/edit/:id',component:EditTable},
  { path:'/tables/delete/:id',component:DeleteTable},
  { path:'/tables/book_table',component:BookTable},

  { path:'/orders',component:Orders},
  { path:'/orders/create',component:CreateOrder},
  { path:'/orders/show/:id',component:ShowOrder},
  { path:'/orders/delete/:id',component:DeleteOrder},

  { path:'/money_receipts',component:MoneyReceipts},
  { path:'/money_receipts/create',component:CreateMoneyReceipt},
  { path:'/money_receipts/show/:id',component:ShowMoneyReceipt},
  { path:'/money_receipts/edit/:id',component:EditMoneyReceipt},
  { path:'/money_receipts/delete/:id',component:DeleteMoneyReceipt},

  { path:'/raw_materials',component:RawMaterials},
  { path:'/raw_materials/create',component:CreateRawMaterial},
  { path:'/raw_materials/show/:id',component:ShowRawMaterial},
  { path:'/raw_materials/edit/:id',component:EditRawMaterial},
  { path:'/raw_materials/delete/:id',component:DeleteRawMaterial},

  { path:'/purchases',component:Purchases},

  { path:'/suppliers',component:Suppliers},
  { path:'/suppliers/create',component:CreateSupplier},
  { path:'/suppliers/show/:id',component:ShowSupplier},
  { path:'/suppliers/edit/:id',component:EditSupplier},
  { path:'/suppliers/delete/:id',component:DeleteSupplier},
]


const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router