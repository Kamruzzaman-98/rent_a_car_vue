<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const assignment = ref(null)
const error = ref(null)

const route = useRoute()
const router = useRouter()

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/driver-assignments/${route.params.id}`, {
      headers: { Accept: 'application/json' }
    })
    const data = await res.json()
    assignment.value = data.assignment || data
  } catch (err) {
    console.error('Error fetching assignment:', err)
    error.value = 'Failed to load assignment details.'
  }
})

const goBack = () => {
  router.push('/driver-assignments')
}
</script>

<template>
  <div class="container mt-4">
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div v-else-if="assignment" class="card shadow text-dark">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Assignment Details</h4>
      </div>
      <div class="card-body">
        <div class="table-responsive">
          <table class="table table-bordered" style="color: #000000;">
            <tbody>
              <tr>
                <th style="width: 30%;">Assignment ID</th>
                <td>{{ assignment.id }}</td>
              </tr>
              <tr>
                <th>Driver</th>
                <td>{{ assignment.driver?.name ?? 'N/A' }}</td>
              </tr>
              <tr>
                <th>Booking ID</th>
                <td>{{ assignment.booking_id }}</td>
              </tr>
              <tr v-if="assignment.created_at">
                <th>Created At</th>
                <td>{{ new Date(assignment.created_at).toLocaleString() }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <button class="btn" style="background-color: #27548A; color: white;" @click="goBack">
          Back to Assignment List
        </button>
      </div>
    </div>
  </div>
</template>
