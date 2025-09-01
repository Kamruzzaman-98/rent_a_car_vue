<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const expense = ref(null)
const error = ref('')

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/expenses/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to load expense')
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
    <div class="card shadow text-dark">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Expense Details</h4>
      </div>

      <div class="card-body" v-if="expense">
        <table class="table table-bordered" style="color: #000000;">
          <tbody>
            <tr>
              <th style="width: 30%;">ID</th>
              <td>{{ expense.id }}</td>
            </tr>
            <tr>
              <th>Category</th>
              <td>{{ expense.category }}</td>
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
              <th>Date</th>
              <td>{{ new Date(expense.expense_date).toLocaleDateString() }}</td>
            </tr>
          </tbody>
        </table>

        <router-link to="/expenses" class="btn text-white mt-3" style="background-color: #27548A;">
          Back to List
        </router-link>
      </div>

      <div v-else class="card-body text-danger">
        <p>{{ error }}</p>
      </div>
    </div>
  </div>
</template>
