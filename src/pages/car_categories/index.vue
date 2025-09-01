<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const categories = ref([])

const apiUrl = 'http://127.0.0.1:8000/api/car-categories'

onMounted(async () => {
  try {
    const res = await fetch(apiUrl, {
      headers: { Accept: 'application/json' }
    })
    const data = await res.json()
    categories.value = data.car_categories || data
  } catch (err) {
    console.error('Fetch Error:', err)
  }
})

const goToShow = (id) => router.push(`/car-categories/show/${id}`)
const goToEdit = (id) => router.push(`/car-categories/edit/${id}`)

const deleteCategory = async (id) => {
  if (!confirm('Are you sure to delete this category?')) return

  try {
    const res = await fetch(`${apiUrl}/${id}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json' }
    })

    if (res.ok) {
      categories.value = categories.value.filter(cat => cat.id !== id)
      alert('Category deleted successfully.')
    } else {
      alert('Failed to delete category.')
    }
  } catch (err) {
    alert('Error: ' + err.message)
  }
}
</script>


<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0" style="color: white;">Car Categories</h4>
      </div>

      <div class="card-body" style="color: #000000;">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <router-link to="/car-categories/create" class="btn" style="background-color: #27548A; color: white;">
            Add Category
          </router-link>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle" style="color: #222831;">
            <thead style="color: #000000;">
              <tr>
                <th>Category ID</th>
                <th>Category</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="cat in categories" :key="cat.id">
                <td>{{ cat.id }}</td>
                <td>{{ cat.name }}</td>
                <td>{{ cat.description }}</td>
                <td>
                  <button class="btn btn-sm" style="background-color: #27548A; color: white;" @click="goToShow(cat.id)">Show</button>
                  <button class="btn btn-sm btn-warning text-white ms-1" @click="goToEdit(cat.id)">Edit</button>
                  <button class="btn btn-sm btn-danger ms-1" @click="deleteCategory(cat.id)">Delete</button>
                </td>
              </tr>
              <tr v-if="categories.length === 0">
                <td colspan="4" class="text-center text-muted">No categories found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
