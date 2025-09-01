<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const assignments = ref([])

const fetchAssignments = async () => {
  const res = await fetch('http://127.0.0.1:8000/api/driver-assignments')
  const data = await res.json()
  assignments.value = data
}

const destroy = async (id) => {
  if (confirm('Are you sure to delete this assignment?')) {
    await fetch(`http://127.0.0.1:8000/api/driver-assignments/${id}`, {
      method: 'DELETE'
    })
    fetchAssignments()
  }
}

onMounted(() => {
  fetchAssignments()
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Driver Assignments</h4>
      </div>

      <div class="card-body text-dark">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <router-link to="/driver-assignments/create" class="btn text-white" style="background-color: #27548A;">Assign Driver</router-link>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle">
            <thead style="color: #000000;">
              <tr>
                <th>ID</th>
                <th>Driver Name</th>
                <th>Booking ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="assignment in assignments" :key="assignment.id">
                <td>{{ assignment.id }}</td>
                <td>{{ assignment.driver?.name ?? 'N/A' }}</td>
                <td>{{ assignment.booking_id }}</td>
                <td>
                  <router-link :to="`/driver-assignments/show/${assignment.id}`" class="btn btn-sm text-white" style="background-color: #27548A;">View</router-link>
                  <router-link :to="`/driver-assignments/edit/${assignment.id}`" class="btn btn-sm btn-warning text-white mx-1">Edit</router-link>
                  <button class="btn btn-sm btn-danger" @click="destroy(assignment.id)">Delete</button>
                </td>
              </tr>
              <tr v-if="assignments.length === 0">
                <td colspan="4" class="text-center text-muted">No driver assignments found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
