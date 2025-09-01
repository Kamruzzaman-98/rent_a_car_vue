<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const expenses = ref([])
const router = useRouter()

const fetchExpenses = async () => {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/expenses')
    const data = await res.json()
    expenses.value = data.expenses ?? data
  } catch (error) {
    console.error('Failed to load expenses:', error)
  }
}

const destroy = async (id) => {
  if (confirm('Are you sure to delete this expense?')) {
    await fetch(`http://127.0.0.1:8000/api/expenses/${id}`, {
      method: 'DELETE'
    })
    fetchExpenses()
  }
}

onMounted(() => {
  fetchExpenses()
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">General Expenses List</h4>
      </div>
      <div class="card-body">

        <div class="d-flex justify-content-between align-items-center mb-3">
          <router-link to="/expenses/create" class="btn text-white" style="background-color: #27548A;">
            Add New Expense
          </router-link>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle">
            <thead style="color: #000000;">
              <tr>
                <th>ID</th>
                <th>Category</th>
                <th>Description</th>
                <th>Amount (TK)</th>
                <th>Date</th>
                <th style="width: 200px;">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="expense in expenses" :key="expense.id">
                <td>{{ expense.id }}</td>
                <td>{{ expense.category }}</td>
                <td>{{ expense.description }}</td>
                <td>{{ Number(expense.amount).toFixed(2) }}</td>
                <td>{{ new Date(expense.expense_date).toLocaleDateString() }}</td>
                <td>
                  <router-link :to="`/expenses/show/${expense.id}`" class="btn btn-sm text-white" style="background-color: #27548A;">Show</router-link>
                  <router-link :to="`/expenses/edit/${expense.id}`" class="btn btn-sm btn-warning text-white mx-1">Edit</router-link>
                  <button @click="destroy(expense.id)" class="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
              <tr v-if="expenses.length === 0">
                <td colspan="6" class="text-center text-muted">No expenses found.</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  </div>
</template>
