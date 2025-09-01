<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const payment = ref(null)
const error = ref('')

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/payments/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to load payment details')
    const data = await res.json()
    payment.value = data.payment ?? data // Adjust if API returns { payment: { ... } }
  } catch (err) {
    console.error(err)
    error.value = 'Failed to load payment information.'
  }
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Payment Details</h4>
      </div>

      <div class="card-body text-dark" v-if="payment">
        <table class="table table-bordered">
          <tbody>
            <tr>
              <th style="width: 30%;">Booking ID</th>
              <td>{{ payment.booking_id }}</td>
            </tr>
            <tr>
              <th>Amount</th>
              <td>{{ Number(payment.amount).toFixed(2) }} Tk</td>
            </tr>
            <tr>
              <th>Payment Method</th>
              <td>{{ payment.payment_method }}</td>
            </tr>
            <tr>
              <th>Transaction ID</th>
              <td>{{ payment.transaction_id }}</td>
            </tr>
            <tr>
              <th>Status</th>
              <td>  <span
                    class="badge"
                    :class="{
                      'bg-success': payment.status === 'paid',
                      'bg-danger': payment.status === 'failed',
                      'bg-danger': payment.status === 'refunded'
                    }"
                  >
                    {{ payment.status }}
                  </span></td>
            </tr>
            <tr>
              <th>Paid At</th>
              <td>{{ new Date(payment.paid_at).toLocaleString() }}</td>
            </tr>
          </tbody>
        </table>

        <router-link to="/payments" class="btn text-white mt-3" style="background-color: #27548A;">
          Back to Payment List
        </router-link>
      </div>
    </div>
  </div>
</template>
