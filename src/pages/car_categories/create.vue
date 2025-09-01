<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const category = ref({ name: '', description: '' })

const submit = async () => {
  const res = await fetch('http://127.0.0.1:8000/api/car-categories', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(category.value)
  })

  if (res.ok) {
    alert('Category created successfully.')
    router.push('/car-categories')
  } else {
    alert('Failed to create category.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Create New Car Category</h4>
      </div>
      <div class="card-body" style="color: #000000;">
        <form @submit.prevent="submit">
          <div class="mb-3">
            <label>Category Name:</label>
            <input v-model="category.name" type="text" class="form-control" required />
          </div>
          <div class="mb-3">
            <label>Description:</label>
            <textarea v-model="category.description" class="form-control" rows="3"></textarea>
          </div>
          <div class="d-grid gap-2">
            <button class="btn btn-success">Save Category</button>
            <router-link to="/car-categories" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
