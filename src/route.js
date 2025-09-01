
import { createRouter, createWebHistory } from 'vue-router'


import About from './components/About.vue'
import JsonCom from './components/JsonCom.vue'
import ComputedCom from './components/ComputedCom.vue'
import ReactiveCom from './components/reactiveCom.vue'



import Orders from './pages/orders/index.vue'
import ShowOrder from './pages/orders/show.vue'

import Vendor from './pages/vendors/index.vue'


import CarUserList from './pages/car_users/index.vue'
import CarUserShow from './pages/car_users/show.vue'
import CarUserCreate from './pages/car_users/create.vue'
import CarUserEdit from './pages/car_users/edit.vue'


import CarIndex from './pages/cars/index.vue'
import CarShow from './pages/cars/show.vue'
import CarCreate from './pages/cars/create.vue'
import CarEdit from './pages/cars/edit.vue'
import CarDelete from './pages/cars/delete.vue'


import CarCategoryList from './pages/car_categories/index.vue'
import CarCategoryShow from './pages/car_categories/show.vue'
import CarCategoryCreate from './pages/car_categories/create.vue'
import CarCategoryEdit from './pages/car_categories/edit.vue'


import Customer from './pages/customers/index.vue'
import ShowCustomer from './pages/customers/show.vue'
import CreateCustomer from './pages/customers/create.vue'
import EditCustomer from './pages/customers/edit.vue'
import DeleteCustomer from './pages/customers/delete.vue'

import BookingList from './pages/bookings/index.vue'
import ShowBooking from './pages/bookings/show.vue'
import EditBooking from './pages/bookings/edit.vue'
import AvailableCar from './pages/bookings/available_car.vue'
import BookingCreate from './pages/bookings/create.vue'
import Invoice from './pages/bookings/invoice.vue'

import DriverList from './pages/drivers/index.vue'
import EditDriver from './pages/drivers/edit.vue'
import ShowDriver from './pages/drivers/show.vue'
import CreateDriver from './pages/drivers/create.vue'

import DriverPayment from './pages/driver_payments/index.vue'

import ShowDriverPayment from './pages/driver_payments/show.vue'
import EditDriverPayment from './pages/driver_payments/edit.vue'

import DriverAssignment from './pages/driver_assignments/index.vue'
import CreateDriverAssignment from './pages/driver_assignments/create.vue'
import ShowDriverAssignment from './pages/driver_assignments/show.vue'
import EditDriverAssignment from './pages/driver_assignments/edit.vue'

import PaymentList from './pages/payments/index.vue'
import CreatePayment from './pages/payments/create.vue'
import ShowPayment from './pages/payments/show.vue'
import EditPayment from './pages/payments/edit.vue'

import ExpenseList from './pages/expenses/index.vue'
import CreateExpense from './pages/expenses/create.vue'
import EditExpense from './pages/expenses/edit.vue'
import ShowExpense from './pages/expenses/show.vue'

import CarExpensesList from './pages/car_expenses/index.vue'
import CreateCarExpense from './pages/car_expenses/create.vue'
import ShowCarExpense from './pages/car_expenses/show.vue'
import EditCarExpense from './pages/car_expenses/edit.vue'


import Dashboard from './pages/dashboard/dashboard.vue'

import Profit from './pages/profit/profit.vue'






const routes = [
 
  { path:'/about', component: About },
  { path:'/book',component:ComputedCom},
  { path:'/list',component:JsonCom},
  { path:'/counter',component:ReactiveCom},
  { path:'/customers',component:Customer},
 

  { path:'/orders',component:Orders},
  { path:'/orders/show/:id',component:ShowOrder},


  { path:'/vendors',component:Vendor},


    { path: '/car-users', component: CarUserList },
    { path: '/car-users/show/:id', component: CarUserShow },
    { path: '/car-users/create', component: CarUserCreate },
    { path: '/car-users/edit/:id', component: CarUserEdit },

    { path: '/cars', component: CarIndex },
    { path: '/cars/show/:id', component: CarShow },
    { path: '/cars/create', component: CarCreate },
    { path: '/cars/edit/:id', component: CarEdit },
    { path: '/cars/delete/:id', component: CarDelete },

    { path: '/car-categories', component: CarCategoryList },
    { path: '/car-categories/show/:id', component: CarCategoryShow },
    { path: '/car-categories/create', component: CarCategoryCreate },
    { path: '/car-categories/edit/:id', component: CarCategoryEdit },

    { path: '/customers', component:Customer },
    { path: '/customers/show/:id',component:ShowCustomer },
    { path: '/customers/edit/:id',component:EditCustomer },
    { path: '/customers/create',component:CreateCustomer },
    { path: '/customers/delete/:id',component:DeleteCustomer },

    { path: '/bookings', component: BookingList },
    { path: '/bookings/show/:id', component: ShowBooking },
    { path: '/bookings/edit/:id', component: EditBooking },
    { path: '/bookings/create', name: 'BookingCreate', component: BookingCreate },

    { path: '/available-cars', component: AvailableCar },
    { path: '/bookings/:id/invoice', name: 'BookingInvoice', component: Invoice },
 

    { path: '/drivers', component: DriverList },
    { path: '/drivers/create', component: CreateDriver },
    { path: '/drivers/show/:id', component: ShowDriver },
    { path: '/drivers/edit/:id', component: EditDriver },

    { path: '/driver-payments', component: DriverPayment},
   
    { path: '/driver-payments/show/:id', component: ShowDriverPayment},
    { path: '/driver-payments/edit/:id', component: EditDriverPayment},
    
    { path: '/driver-assignments', component: DriverAssignment},
    { path: '/driver-assignments/create', component: CreateDriverAssignment},
    { path: '/driver-assignments/show/:id', component: ShowDriverAssignment },
    { path: '/driver-assignments/edit/:id', component: EditDriverAssignment },

    { path: '/payments', component: PaymentList },
    { path: '/payments/create', component: CreatePayment },
    { path: '/payments/show/:id', component: ShowPayment },
    { path: '/payments/edit/:id', component: EditPayment },
    
    { path: '/expenses', component: ExpenseList },
    { path: '/expenses/create', component: CreateExpense },
    { path: '/expenses/show/:id', component: ShowExpense },
    { path: '/expenses/edit/:id', component: EditExpense },

    { path: '/car-expenses', component: CarExpensesList },
    { path: '/car-expenses/create', component: CreateCarExpense },
    { path: '/car-expenses/show/:id', component: ShowCarExpense },
    { path: '/car-expenses/edit/:id', component: EditCarExpense },


    { path: '/', component: Dashboard },

    { path: '/profit', component: Profit },
  
    
]


const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

