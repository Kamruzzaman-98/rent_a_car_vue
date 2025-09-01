<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const category = ref('')
const description = ref('')
const amount = ref('')
const expense_date = ref('')
const error = ref('')

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/expenses/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to load expense')

    const data = await res.json()
    category.value = data.category
    description.value = data.description
    amount.value = data.amount
    expense_date.value = data.expense_date
  } catch (err) {
    console.error(err)
    error.value = 'Failed to load expense data.'
  }
})

const updateExpense = async () => {
  const form = new FormData()
  form.append('_method', 'PUT')
  form.append('category', category.value)
  form.append('description', description.value)
  form.append('amount', amount.value)
  form.append('expense_date', expense_date.value)

  try {
    const res = await fetch(`http://127.0.0.1:8000/api/expenses/${route.params.id}`, {
      method: 'POST',
      body: form,
      headers: {
        Accept: 'application/json',
      }
    })

    if (res.ok) {
      router.push('/expenses')
    } else {
      const errData = await res.json()
      error.value = errData.message || 'Failed to update expense.'
    }
  } catch (err) {
    console.error(err)
    error.value = 'An error occurred.'
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Edit Expense</h4>
      </div>
      <div class="card-body">
        <form @submit.prevent="updateExpense">
          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <div class="mb-3">
            <label for="category" class="form-label">Category</label>
            <input v-model="category" type="text" class="form-control" id="category" required />
          </div>

          <div class="mb-3">
            <label for="description" class="form-label">Description</label>
            <textarea v-model="description" class="form-control" id="description" required></textarea>
          </div>

          <div class="mb-3">
            <label for="amount" class="form-label">Amount (TK)</label>
            <input v-model="amount" type="number" class="form-control" id="amount" required />
          </div>

          <div class="mb-3">
            <label for="expense_date" class="form-label">Date</label>
            <input v-model="expense_date" type="date" class="form-control" id="expense_date" required />
          </div>

          <div class="d-flex justify-content-between">
            <button type="submit" class="btn btn-success">Update Expense</button>
            <router-link to="/expenses" class="btn text-white" style="background-color: #27548A;">
             Back To List
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
