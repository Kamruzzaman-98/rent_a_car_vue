<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Form fields
const car_id = ref('')
const description = ref('')
const amount = ref('')
const expense_date = ref('')

// Car list (assumed fetched from backend for dropdown)
const cars = ref([])

const fetchCars = async () => {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/cars') // Adjust endpoint if needed
    const data = await res.json()
    cars.value = data.cars ?? data
  } catch (error) {
    console.error('Failed to load cars:', error)
  }
}

const storeExpense = async () => {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/car-expenses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        car_id: car_id.value,
        description: description.value,
        amount: amount.value,
        expense_date: expense_date.value,
      }),
    })

    if (!res.ok) throw new Error('Failed to create expense')

    router.push('/car-expenses')
  } catch (error) {
    console.error('Error creating expense:', error)
  }
}

onMounted(() => {
  fetchCars()
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Add New Car Expense</h4>
      </div>
      <div class="card-body">
        <form @submit.prevent="storeExpense">
          <div class="mb-3">
            <label for="car_id" class="form-label">Car</label>
            <select v-model="car_id" id="car_id" class="form-select" required>
              <option value="" disabled>Select a car</option>
              <option v-for="car in cars" :key="car.id" :value="car.id">
                {{ car.name }}
              </option>
            </select>
          </div>

                <div class="mb-3">
                  <label for="description" class="form-label">Description</label>
                  <textarea
                    v-model="description"
                    id="description"
                    class="form-control"
                    rows="3"
                    required
                  ></textarea>
                </div>


          <div class="mb-3">
            <label for="amount" class="form-label">Amount (TK)</label>
            <input v-model="amount" type="number" id="amount" class="form-control" step="0.01" required />
          </div>

          <div class="mb-3">
            <label for="expense_date" class="form-label">Expense Date</label>
            <input v-model="expense_date" type="date" id="expense_date" class="form-control" required />
          </div>

          <div class="d-flex justify-content-between">
            <button type="submit" class="btn btn-success">Save Expense</button>
            <router-link to="/car-expenses" class="btn btn-secondary" style="background-color: #27548A;">Back To List</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
