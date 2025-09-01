<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const invoice = ref(null)
const loading = ref(true)
const error = ref('')


function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })
}


function printInvoice() {
  const printContents = document.querySelector('.invoice-wrapper').innerHTML
  const originalContents = document.body.innerHTML
  document.body.innerHTML = printContents
  window.print()
  document.body.innerHTML = originalContents
  window.location.reload()
}

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/bookings/${route.params.id}/invoice`)
    if (!res.ok) throw new Error('Failed to load invoice')
    const data = await res.json()
    invoice.value = data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="container mt-4">
    <div v-if="loading">Loading invoice...</div>
    <div v-else-if="error" class="text-danger">{{ error }}</div>
    <div v-else>
      <div class="invoice-wrapper shadow rounded p-4 mb-4 bg-white">

        <!-- Header -->
        <div class="text-center mb-4">
          <h2 style="color: #27548A;">Rent-A-Car Invoice</h2>
          <p><strong>Booking ID:</strong> {{ invoice.booking.id }}</p>
          <p><strong>Booking Date:</strong> {{ formatDate(invoice.booking.created_at) }}</p>
          <p>
            <strong>Status: </strong>
            <span
              :class="{
                'badge bg-success': invoice.booking.status === 'completed',
                'badge bg-warning': invoice.booking.status === 'pending',
                'badge bg-danger': invoice.booking.status === 'cancelled',
                'badge bg-success': invoice.booking.status === 'confirmed'
              }"
              style="color: white;"
            >
              {{ invoice.booking.status }}
            </span>
          </p>
        </div>

        <!-- Customer -->
        <div class="section-title">Customer Information</div>
        <table class="details-table">
          <tr>
            <th>Name</th>
            <td>{{ invoice.booking.customer.car_user.name }}</td>
            <th>Phone</th>
            <td>{{ invoice.booking.customer.phone }}</td>
          </tr>
        </table>

        <!-- Driver -->
        <div class="section-title">Driver Information</div>
        <table class="details-table">
          <tr>
            <th>Name</th>
            <td>{{ invoice.booking.driver?.name ?? 'No Driver Assigned' }}</td>
            <th>Phone</th>
            <td>{{ invoice.booking.driver?.phone ?? 'N/A' }}</td>
          </tr>
        </table>

        <!-- Trip -->
        <div class="section-title">Trip Details</div>
        <table class="details-table">
          <tr>
            <th>From</th>
            <td>{{ invoice.booking.from_location }}</td>
            <th>To</th>
            <td>{{ invoice.booking.to_location }}</td>
          </tr>
          <tr>
            <th>Car</th>
            <td>{{ invoice.booking.car.name }}</td>
            <th>License Plate</th>
            <td>{{ invoice.booking.car.license_plate }}</td>
          </tr>
          <tr>
            <th>Start Date</th>
            <td>{{ formatDate(invoice.booking.start_date) }}</td>
            <th>End Date</th>
            <td>{{ formatDate(invoice.booking.end_date) }}</td>
          </tr>
        </table>

                <!-- Fare -->
                <div class="section-title">Payment Summary</div>
                <table class="details-table">
                  <tr>
                    <th>Description</th>
                    <th class="text-start">Amount (Tk)</th>
                  </tr>
                  <tr>
                    <td>Base Price</td>
                    <td class="text-start">{{ invoice.base_price }}</td>
                  </tr>
                  <tr>
                    <td>Driver Fee</td>
                    <td class="text-start">{{ invoice.driver_fee }}</td>
                  </tr>
                  <tr>
                    <td>Taxes & Fees</td>
                    <td class="text-start">{{ invoice.taxes }}</td>
                  </tr>
                  <tr>
                    <th>Grand Total</th>
                    <th class="text-start">{{ invoice.total_price }}</th>
                  </tr>
                  <tr>
                    <td class="text-start text-danger fw-bold">Due</td>
                    <td class="text-start text-danger fw-bold">{{ invoice.due }} Tk</td>
                  </tr>
                  <tr>
                    <th>Total Paid</th>
                    <th class="text-start text-success fw-bold">{{ invoice.total_paid }} Tk</th>
                  </tr>
                </table>


        <!-- Buttons -->
        <div class="d-flex justify-content-between mt-4 no-print">
          <router-link to="/bookings" class="btn btn-secondary">Back to List</router-link>
          <button class="btn btn-primary" @click="printInvoice">Print Invoice</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.section-title {
  font-weight: 600;
  font-size: 16px;
  color: #023e8a;
  margin: 20px 0 10px;
  padding-bottom: 6px;
  border-bottom: 2px solid #90e0ef;
}
.details-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}
.details-table th,
.details-table td {
  border: 1px solid #dee2e6;
  padding: 10px;
  font-size: 14px;
}
.details-table th {
  background-color: #caf0f8;
  color: #023e8a;
}

/* Print Styles */
@media print {
  body * {
    visibility: hidden;
  }
  .invoice-wrapper,
  .invoice-wrapper * {
    visibility: visible;
  }
  .invoice-wrapper {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
  }
  .no-print {
    display: none !important;
  }
}
</style>
