<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const driver = ref(null)
const name = ref('')
const phone = ref('')
const license_number = ref('')
const is_available = ref(true)
const license_file = ref(null)
const photo = ref(null)

onMounted(async () => {
  const res = await fetch(`http://127.0.0.1:8000/api/drivers/${route.params.id}`)
  const data = await res.json()
  driver.value = data
  name.value = data.name
  phone.value = data.phone
  license_number.value = data.license_number
  is_available.value = !!data.is_available
})

const update = async () => {
  const formData = new FormData()
  formData.append('name', name.value)
  formData.append('phone', phone.value)
  formData.append('license_number', license_number.value)
  formData.append('is_available', is_available.value ? 1 : 0)

  if (license_file.value) {
    formData.append('license_file', license_file.value)
  }
  if (photo.value) {
    formData.append('photo', photo.value)
  }

  formData.append('_method', 'PUT') // for Laravel PUT support via POST

  await fetch(`http://127.0.0.1:8000/api/drivers/${route.params.id}`, {
    method: 'POST',
    body: formData
  })

  router.push('/drivers')
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Edit Driver</h4>
      </div>
      <div class="card-body">
        <form @submit.prevent="update" enctype="multipart/form-data">
          <div class="mb-3">
            <label for="name" class="form-label">Name:</label>
            <input v-model="name" type="text" id="name" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="phone" class="form-label">Phone:</label>
            <input v-model="phone" type="text" id="phone" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="license_number" class="form-label">License Number:</label>
            <input v-model="license_number" type="text" id="license_number" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="license_file" class="form-label">License File (new):</label>
            <input type="file" id="license_file" class="form-control"
              @change="e => license_file.value = e.target.files[0]" />
            <div v-if="driver?.license_file" class="mt-2">
              <small>Current:
                <a :href="`http://127.0.0.1:8000/uploads/licenses/${driver.license_file}`" target="_blank">View</a>
              </small>
            </div>
          </div>

          <div class="mb-3">
            <label for="photo" class="form-label">Photo (new):</label>
            <input type="file" id="photo" class="form-control"
              @change="e => photo.value = e.target.files[0]" />
            <div v-if="driver?.photo" class="mt-2">
              <img :src="`http://127.0.0.1:8000/uploads/drivers/${driver.photo}`" width="80" class="img-thumbnail" />
            </div>
          </div>

          <div class="mb-3">
            <label for="is_available" class="form-label">Is Available:</label>
            <select v-model="is_available" id="is_available" class="form-select" required>
              <option :value="true">Yes</option>
              <option :value="false">No</option>
            </select>
          </div>

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-success">Update Driver</button>
            <router-link to="/drivers" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
