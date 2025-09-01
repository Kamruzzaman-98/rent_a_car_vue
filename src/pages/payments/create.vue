<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const booking_id = ref('')
const amount = ref('')
const payment_method = ref('')
const status = ref('paid')
const transaction_id = ref('')
const error = ref('')
const bookings = ref([])

onMounted(async () => {
  try {
    
    const res = await fetch('http://127.0.0.1:8000/api/bookings?all=1')
    const data = await res.json()
    bookings.value = data.bookings || data
  } catch (err) {
    console.error('Failed to load bookings:', err)
    error.value = 'Failed to load booking data'
  }
})


// Update amount when booking selected
const updateAmount = () => {
  const selected = bookings.value.find(b => b.id == booking_id.value)
  amount.value = selected?.total_fare || selected?.total_price || ''
}



watch(payment_method, (newVal) => {
  if (newVal === 'Cash') {
    transaction_id.value = 'N/A'
  } else {
    transaction_id.value = ''
  }
})

const submit = async () => {
  error.value = ''

  const formData = new FormData()
  formData.append('booking_id', booking_id.value)
  formData.append('amount', amount.value)
  formData.append('payment_method', payment_method.value)
  formData.append('status', status.value)
  formData.append('transaction_id', transaction_id.value || 'N/A') 

  const res = await fetch('http://127.0.0.1:8000/api/payments', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData
  })

  if (res.ok) {
    router.push('/payments')
  } else {
    const data = await res.json()
    error.value = data.message || 'Failed to create payment'
  }
}
</script>


<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Create New Payment</h4>
      </div>
      <div class="card-body text-dark">
        <form @submit.prevent="submit">
          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <div class="mb-3">
            <label class="form-label">Booking</label>
            <select class="form-select" v-model="booking_id" @change="updateAmount" required>
              <option value="">Select Booking</option>
              <option v-for="booking in bookings" :key="booking.id" :value="booking.id">
                Booking #{{ booking.id }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label">Amount (Tk)</label>
            <input type="number" class="form-control" v-model="amount" required disabled/>
          </div>

          <div class="mb-3">
            <label class="form-label">Payment Method</label>
            <select class="form-select" v-model="payment_method" required>
              <option value="">Select Method</option>
              <option value="Cash">Cash</option>
              <option value="bKash">bKash</option>
              <option value="Card">Card</option>
            </select>
          </div>

   
          <div class="mb-3" v-if="payment_method === 'bKash' || payment_method === 'Card'">
            <label class="form-label">Transaction ID</label>
            <input type="text" class="form-control" v-model="transaction_id" placeholder="Enter Transaction ID" required />
          </div>

        
          <div class="mb-3">
            <label class="form-label">Status</label>
            <select class="form-select" v-model="status" required>
              <option value="paid">Paid</option>
              <option value="refunded">Refunded</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-success">Save Payment</button>
            <router-link to="/payments" class="btn text-white" style="background-color: #27548A;">
              Back To List
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
