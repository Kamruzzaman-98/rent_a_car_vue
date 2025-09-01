<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const error = ref('')
const form = reactive({
  name: '',
  phone: '',
  license_number: '',
  license_file: null,
  photo: null,
  is_available: '1'
})

const handleFileUpload = (field, event) => {
  form[field] = event.target.files[0]
}

const submitDriver = async () => {
  error.value = ''
  const formData = new FormData()
  for (const key in form) {
    formData.append(key, form[key])
  }

  try {
    const res = await fetch('http://127.0.0.1:8000/api/drivers', {
      method: 'POST',
      headers: {
        Accept: 'application/json'
      },
      body: formData
    })

    if (!res.ok) {
      const data = await res.json()
      error.value = data.message || 'Failed to create driver.'
      return
    }

    router.push('/drivers')
  } catch (err) {
    error.value = err.message
  }
}
</script>

<template>
  <div class="container">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Create New Driver</h4>
      </div>
      <div class="card-body" style="color: #000000;">
        <form @submit.prevent="submitDriver" enctype="multipart/form-data">
          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <div class="mb-3">
            <label for="name" class="form-label">Driver Name:</label>
            <input v-model="form.name" type="text" id="name" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="phone" class="form-label">Phone:</label>
            <input v-model="form.phone" type="text" id="phone" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="license_number" class="form-label">License Number:</label>
            <input v-model="form.license_number" type="text" id="license_number" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="license_file" class="form-label">License File (PDF/Image):</label>
            <input
              type="file"
              id="license_file"
              class="form-control"
              @change="handleFileUpload('license_file', $event)"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>

          <div class="mb-3">
            <label for="photo" class="form-label">Photo:</label>
            <input
              type="file"
              id="photo"
              class="form-control"
              @change="handleFileUpload('photo', $event)"
              accept=".jpg,.jpeg,.png"
            />
          </div>

          <div class="mb-3">
            <label for="is_available" class="form-label">Is Available:</label>
            <select v-model="form.is_available" id="is_available" class="form-select" required>
              <option value="1">Yes</option>
              <option value="0">No</option>
            </select>
          </div>

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-success">Save Driver</button>
            <router-link to="/drivers" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
