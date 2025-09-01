<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import axios from 'axios'

const router = useRouter()
const toast = useToast()
const bookings = ref([])
const currentPage = ref(1)
const lastPage = ref(1)
const searchId = ref('')

const fetchBookings = async (page = 1) => {
  try {
    const params = { page }
    if (searchId.value.trim() !== '') {
      params.booking_id = searchId.value.trim()
    }
    const res = await axios.get('http://127.0.0.1:8000/api/bookings', { params })
    bookings.value = res.data.data
    currentPage.value = res.data.current_page
    lastPage.value = res.data.last_page
  } catch (err) {
    toast.error('Failed to load bookings')
  }
}


watch(searchId, (newVal, oldVal) => {
  
  fetchBookings(1)
})

onMounted(() => {
  fetchBookings()
})

const goToShow = (id) => router.push(`/bookings/show/${id}`)
const goToEdit = (id) => router.push(`/bookings/edit/${id}`)
const goToInvoice = (id) => window.open(`http://127.0.0.1:8000/bookings/${id}/invoice`, '_blank')

const confirmBooking = async (id) => {
  if (!confirm('Confirm this booking?')) return
  try {
    const res = await axios.post(`http://127.0.0.1:8000/api/bookings/${id}/confirm`)
    const updatedBooking = res.data.booking
    const index = bookings.value.findIndex(b => b.id === id)
    if (index !== -1) {
      bookings.value[index] = { ...bookings.value[index], status: updatedBooking.status }
    }
    toast.success(res.data.message || 'Booking confirmed!')
  } catch (err) {
    toast.error('Failed to confirm booking')
  }
}

const cancelBooking = async (id) => {
  if (!confirm('Cancel this booking?')) return
  try {
    const res = await axios.post(`http://127.0.0.1:8000/api/bookings/${id}/cancel`)
    const updatedBooking = res.data.booking
    const index = bookings.value.findIndex(b => b.id === id)
    if (index !== -1) {
      bookings.value[index] = { ...bookings.value[index], status: updatedBooking.status }
    }
    toast.success(res.data.message || 'Booking cancelled!')
  } catch (err) {
    toast.error('Failed to cancel booking')
  }
}

const resetSearch = () => {
  searchId.value = ''
  fetchBookings(1)
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0">Booking List</h4>
      </div>

      <div class="card-body text-dark">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <router-link to="/available-cars" class="btn" style="background-color: #27548A; color: white;">
            Create New Booking
          </router-link>

          <!-- Search Input + Reset -->
          <div class="input-group" style="max-width: 220px;">
            <input
              v-model="searchId"
              type="text"
              class="form-control m-1"
              placeholder="Search by Booking ID.."
              aria-label="Booking ID"
            />
            <button
              v-if="searchId"
              class="btn btn-secondary rounded"
              type="button"
              @click="resetSearch"
              title="Reset search"
            >
              Reset
            </button>
          </div>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle">
            <thead>
              <tr>
                <th> ID</th>
                <th>Customer</th>
                <th>Car</th>
                <th>Driver</th>
                <th>From</th>
                <th>To</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Total Fare</th>
                <th>Actions</th>
                <th>Activation</th>
                <th>Invoice</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="booking in bookings" :key="booking.id">
                <td>{{ booking.id }}</td>
                <td>{{ booking.customer_name }}</td>
                <td>{{ booking.car_name }}</td>
                <td>{{ booking.driver_name || 'No Driver' }}</td>
                <td>{{ booking.from_location }}</td>
                <td>{{ booking.to_location }}</td>
                <td>{{ booking.start_date }}</td>
                <td>{{ booking.end_date }}</td>

                <td>
                  <span
                    class="badge"
                    :class="{
                      'bg-success': booking.status === 'confirmed',
                      'bg-danger': booking.status === 'cancelled',
                      'bg-warning': booking.status === 'pending'
                    }"
                  >
                    {{ booking.status }}
                  </span>
                </td>

                <td>{{ (booking.total_fare ?? booking.total_price) + ' TK' }}</td>

                <td>
                  <button
                    class="btn btn-sm text-white"
                    style="background-color: #27548A;"
                    @click="goToShow(booking.id)"
                  >
                    Show
                  </button>
                  <button
                    class="btn btn-sm btn-warning text-white m-1"
                    @click="goToEdit(booking.id)"
                  >
                    Edit
                  </button>
                </td>

                <td>
                  <button class="btn btn-success btn-sm" @click="confirmBooking(booking.id)">
                    Confirm
                  </button>
                  <button class="btn btn-danger btn-sm m-1" @click="cancelBooking(booking.id)">
                    Cancel
                  </button>
                </td>

                <td>
                  <router-link
                    :to="{ name: 'BookingInvoice', params: { id: booking.id } }"
                    class="btn btn-info btn-sm"
                  >
                    Invoice
                  </router-link>
                </td>
              </tr>
              <tr v-if="bookings.length === 0">
                <td colspan="13" class="text-center text-muted">No bookings found.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <nav class="mt-3">
          <ul class="pagination justify-content-center">
            <li class="page-item" :class="{ disabled: currentPage === 1 }">
              <a class="page-link" href="#" @click.prevent="fetchBookings(currentPage - 1)">Previous</a>
            </li>

            <li
              v-for="page in lastPage"
              :key="page"
              class="page-item"
              :class="{ active: currentPage === page }"
            >
              <a class="page-link" href="#" @click.prevent="fetchBookings(page)">{{ page }}</a>
            </li>

            <li class="page-item" :class="{ disabled: currentPage === lastPage }">
              <a class="page-link" href="#" @click.prevent="fetchBookings(currentPage + 1)">Next</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>
