<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const booking_id = ref('')
const amount = ref('')
const payment_method = ref('')
const status = ref('')
const transaction_id = ref('')
const bookings = ref([])
const error = ref('')

onMounted(async () => {
  try {
    // Load existing payment
    const res = await fetch(`http://127.0.0.1:8000/api/payments/${route.params.id}`)
    const data = await res.json()

    booking_id.value = data.booking_id
    amount.value = data.amount
    payment_method.value = data.payment_method
    status.value = data.status
    transaction_id.value = data.transaction_id

    // ✅ Load ALL bookings (not paginated)
    const bookingsRes = await fetch('http://127.0.0.1:8000/api/bookings?all=1')
    const bookingsData = await bookingsRes.json()
    bookings.value = bookingsData.bookings ?? bookingsData
  } catch (err) {
    console.error('Failed to load payment info:', err)
    error.value = 'Failed to load payment details.'
  }
})


// Update amount when booking is selected
const updateAmount = () => {
  const selected = bookings.value.find(b => b.id == booking_id.value)
  amount.value = selected?.total_price || ''
}

// Reset transaction_id if Cash
watch(payment_method, (val) => {
  if (val === 'Cash') transaction_id.value = 'N/A'
  else transaction_id.value = ''
})

const updatePayment = async () => {
  error.value = ''

  const form = new FormData()
  form.append('_method', 'PUT')
  form.append('booking_id', booking_id.value)
  form.append('amount', amount.value)
  form.append('payment_method', payment_method.value)
  form.append('status', status.value)
  form.append('transaction_id', transaction_id.value || 'N/A')

  const res = await fetch(`http://127.0.0.1:8000/api/payments/${route.params.id}`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: form
  })

  if (res.ok) {
    router.push('/payments')
  } else {
    const data = await res.json()
    error.value = data.message || 'Failed to update payment.'
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Edit Payment</h4>
      </div>
      <div class="card-body text-dark">
        <form @submit.prevent="updatePayment">
          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <!-- Booking -->
          <div class="mb-3">
            <label class="form-label">Booking</label>
            <select class="form-select" v-model="booking_id" @change="updateAmount" required>
              <option value="">Select Booking</option>
              <option v-for="b in bookings" :key="b.id" :value="b.id">Booking #{{ b.id }}</option>
            </select>
          </div>

          <!-- Amount -->
          <div class="mb-3">
            <label class="form-label">Amount (Tk)</label>
            <input type="number" class="form-control" v-model="amount" required disabled/>
          </div>

          <!-- Payment Method -->
          <div class="mb-3">
            <label class="form-label">Payment Method</label>
            <select class="form-select" v-model="payment_method" required>
              <option value="">Select Method</option>
              <option value="Cash">Cash</option>
              <option value="bKash">bKash</option>
              <option value="Card">Card</option>
            </select>
          </div>

          <!-- Transaction ID -->
          <div class="mb-3" v-if="payment_method === 'bKash' || payment_method === 'Card'">
            <label class="form-label">Transaction ID</label>
            <input type="text" class="form-control" v-model="transaction_id" required />
          </div>

          <!-- Status -->
          <div class="mb-3">
            <label class="form-label">Status</label>
            <select class="form-select" v-model="status" required>
              <option value="paid">Paid</option>
              <option value="refunded">Refunded</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-success">Update Payment</button>
            <router-link to="/payments" class="btn text-white" style="background-color: #27548A;">
              Back To List
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
