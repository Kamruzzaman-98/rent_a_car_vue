<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const payments = ref([])
const router = useRouter()

const fetchPayments = async () => {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/payments')
    const data = await res.json()
    payments.value = data.payments ?? data
  } catch (error) {
    console.error('Failed to load payments:', error)
  }
}

// 👉 Mark payment as refunded (instead of delete)
const markAsRefunded = async (id) => {
  if (confirm('Are you sure you want to mark this payment as refunded?')) {
    await fetch(`http://127.0.0.1:8000/api/payments/${id}/refund`, {
      method: 'PUT', // custom refund route
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    })
    fetchPayments()
  }
}

onMounted(() => {
  fetchPayments()
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Payments</h4>
      </div>

      <div class="card-body text-dark">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <router-link to="/payments/create" class="btn text-white" style="background-color: #27548A;">
            Create New Payment
          </router-link>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle">
            <thead style="color: #000000;">
              <tr>
                <th>Booking ID</th>
                <th>Amount (Tk)</th>
                <th>Method</th>
                <th>Transaction ID</th>
                <th>Status</th>
                <th>Paid At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="payment in payments" :key="payment.id">
                <td>{{ payment.booking_id }}</td>
                <td>{{ Number(payment.amount).toFixed(2) }} Tk</td>
                <td>{{ payment.payment_method }}</td>
                <td>{{ payment.transaction_id || 'N/A' }}</td>
                <td>
                  <span
                    class="badge"
                    :class="{
                      'bg-success': payment.status === 'paid',
                      'bg-danger': payment.status === 'failed',
                      'bg-danger': payment.status === 'refunded'
                    }"
                  >
                    {{ payment.status }}
                  </span>
                </td>
                <td>{{ new Date(payment.paid_at).toLocaleString() }}</td>
                <td>
                  <router-link :to="`/payments/show/${payment.id}`" class="btn btn-sm text-white" style="background-color: #27548A;">Show</router-link>
                  <router-link :to="`/payments/edit/${payment.id}`" class="btn btn-sm btn-warning text-white mx-1">Edit</router-link>
                  <button
                    v-if="payment.status === 'paid'"
                    @click="markAsRefunded(payment.id)"
                    class="btn btn-sm btn-outline-danger">Refunded</button>
                </td>
              </tr>
              <tr v-if="payments.length === 0">
                <td colspan="7" class="text-center text-muted">No payments found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
