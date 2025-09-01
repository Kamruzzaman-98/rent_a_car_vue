<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const expense = ref({
  car_id: '',
  description: '',
  amount: '',
  expense_date: ''
})

const cars = ref([])
const error = ref('')

onMounted(async () => {
  try {
    // Fetch expense details
    const res = await fetch(`http://127.0.0.1:8000/api/car-expenses/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to fetch expense')
    const data = await res.json()
    expense.value = {
      car_id: data.car_id,
      description: data.description,
      amount: data.amount,
      expense_date: data.expense_date
    }

    // Fetch cars
    const carRes = await fetch('http://127.0.0.1:8000/api/cars')
    const carData = await carRes.json()
    cars.value = carData
  } catch (err) {
    console.error(err)
    error.value = 'Failed to load data.'
  }
})

const updateExpense = async () => {
  const form = new FormData()
  form.append('_method', 'PUT')
  form.append('car_id', expense.value.car_id)
  form.append('description', expense.value.description)
  form.append('amount', expense.value.amount)
  form.append('expense_date', expense.value.expense_date)

  const res = await fetch(`http://127.0.0.1:8000/api/car-expenses/${route.params.id}`, {
    method: 'POST',
    body: form,
    headers: { Accept: 'application/json' }
  })

  if (res.ok) {
    router.push('/car-expenses')
  } else {
    alert('Failed to update expense.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Edit Car Expense</h4>
      </div>
      <div class="card-body text-dark">
        <form @submit.prevent="updateExpense">
          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <div class="mb-3">
            <label for="car_id" class="form-label">Select Car</label>
            <select v-model="expense.car_id" id="car_id" class="form-select" required>
              <option value="">-- Select Car --</option>
              <option v-for="car in cars" :key="car.id" :value="car.id">
                {{ car.name }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label for="description" class="form-label">Description</label>
            <textarea v-model="expense.description" id="description" class="form-control" rows="3" required></textarea>
          </div>

          <div class="mb-3">
            <label for="amount" class="form-label">Amount (TK)</label>
            <input type="number" v-model="expense.amount" id="amount" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="expense_date" class="form-label">Date</label>
            <input type="date" v-model="expense.expense_date" id="expense_date" class="form-control" required />
          </div>

          <div class="d-flex justify-content-between">
            <button type="submit" class="btn btn-success">Update Expense</button>
            <router-link to="/car-expenses" class="btn text-white" style="background-color: #27548A;">
              Back To List
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
