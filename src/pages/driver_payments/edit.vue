<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const amount = ref('')
const error = ref('')
const payment = ref(null)

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/driver-payments/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to load payment')

    const data = await res.json()
    payment.value = data
    amount.value = data.amount
  } catch (err) {
    console.error(err)
    error.value = 'Failed to load payment data.'
  }
})

const updatePayment = async () => {
  const form = new FormData()
  form.append('_method', 'PUT')
  form.append('amount', amount.value)

  const res = await fetch(`http://127.0.0.1:8000/api/driver-payments/${route.params.id}`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: form
  })

  if (res.ok) {
    router.push('/driver-payments')
  } else {
    alert('Failed to update payment.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Edit Driver Payment</h4>
      </div>

      <div class="card-body text-dark" v-if="payment">
        <form @submit.prevent="updatePayment">
          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <div class="mb-3">
            <label class="form-label">Driver</label>
            <input type="text" class="form-control" :value="payment.driver_name" disabled />
          </div>
          <div class="mb-3">
            <label class="form-label">Assignment ID</label>
            <input type="text" class="form-control" :value="payment.assignment_id" disabled />
          </div>

          <div class="mb-3">
            <label class="form-label">Booking ID</label>
            <input type="text" class="form-control" :value="payment.booking_id" disabled />
          </div>

          <div class="mb-3">
            <label class="form-label">Amount (Tk)</label>
            <input type="number" class="form-control" v-model="amount" required />
          </div>

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-success">Update Payment</button>
            <router-link to="/driver-payments" class="btn text-white" style="background-color: #27548A;">
              Back To List
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
