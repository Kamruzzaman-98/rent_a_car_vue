<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const category = ref(null)

onMounted(async () => {
  const res = await fetch(`http://127.0.0.1:8000/api/car-categories/${route.params.id}`)
  const data = await res.json()
  category.value = data.car_category || data
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Category Details</h4>
      </div>
      <div class="card-body">
        <div v-if="category" class="table-responsive">
          <table class="table table-bordered" style="color: #000000;">
            <tbody>
              <tr><th>ID</th><td>{{ category.id }}</td></tr>
              <tr><th>Name</th><td>{{ category.name }}</td></tr>
              <tr><th>Description</th><td>{{ category.description }}</td></tr>
            </tbody>
          </table>
        </div>
        <router-link to="/car-categories" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
      </div>
    </div>
  </div>
</template>