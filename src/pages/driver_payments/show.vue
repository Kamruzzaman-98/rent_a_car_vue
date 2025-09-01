<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const payment = ref(null)

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/driver-payments/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to load payment data')
    payment.value = await res.json()
  } catch (err) {
    console.error('Error:', err)
    alert('Failed to load payment details')
    router.push('/driver-payments')
  }
})
</script>

<template>
  <div class="container mt-4">
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-else-if="payment" class="card shadow text-dark">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Driver Payment Details</h4>
      </div>
      <div class="card-body">
        <div class="table-responsive">
          <table class="table table-bordered" style="color: #000000;">
            <tbody>
              <tr>
                <th style="width: 30%;">Payment ID</th>
                <td>{{ payment.id }}</td>
              </tr>
              <tr>
                <th>Driver</th>
                <td>{{ payment.driver_name ?? 'N/A' }}</td>
              </tr>
              <tr><th>Assignment ID</th><td>{{ payment.assignment_id }}</td></tr>
              <tr>
                <th>Booking ID</th>
                <td>{{ payment.booking_id }}</td>
              </tr>
              <tr>
                <th>Amount</th>
                <td>{{ payment.amount }} TK</td>
              </tr>
              <tr v-if="payment.payment_date">
                <th>Payment Date</th>
                <td>{{ new Date(payment.payment_date).toLocaleString() }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <router-link to="/driver-payments" class="btn" style="background-color: #27548A; color: white;">
          Back to Payment List
        </router-link>
      </div>
    </div>
  </div>
</template>
