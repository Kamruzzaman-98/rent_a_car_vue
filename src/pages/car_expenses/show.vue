<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const expense = ref(null)
const error = ref('')

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/car-expenses/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to fetch expense')
    const data = await res.json()
    expense.value = data
  } catch (err) {
    console.error(err)
    error.value = 'Failed to load expense details.'
  }
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Car Expense Details</h4>
      </div>
      <div class="card-body text-dark" v-if="expense">
        <div class="table-responsive">
          <table class="table table-bordered align-middle" style="color: #000000;">
            <tbody>
              <tr>
                <th style="width: 30%;">ID</th>
                <td>{{ expense.id }}</td>
              </tr>
              <tr>
                <th>Car</th>
                <td>{{ expense.car?.name ?? 'N/A' }}</td>
              </tr>
              <tr>
                <th>Description</th>
                <td>{{ expense.description }}</td>
              </tr>
              <tr>
                <th>Amount (TK)</th>
                <td>{{ Number(expense.amount).toFixed(2) }}</td>
              </tr>
              <tr>
                <th>Expense Date</th>
                <td>{{ expense.expense_date }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <router-link to="/car-expenses" class="btn mt-3 text-white" style="background-color: #27548A;">
          Back to List
        </router-link>
      </div>

      <div class="card-body text-danger" v-else>
        <p>{{ error }}</p>
        <router-link to="/car-expenses" class="btn mt-3 text-white" style="background-color: #27548A;">
          Back to List
        </router-link>
      </div>
    </div>
  </div>
</template>
