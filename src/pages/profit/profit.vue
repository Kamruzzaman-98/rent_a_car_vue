<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'

const profitData = ref(null)
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await axios.get('http://127.0.0.1:8000/api/profit-summary')
    profitData.value = res.data
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})

const cards = computed(() => {
  if (!profitData.value) return {}

  return {
    'Total Income': {
      value: profitData.value.total_income + ' Tk',
      icon: 'bi-cash-coin',
      bg: 'bg-gradient-primary'
    },
    'Driver Expenses': {
      value: profitData.value.driver_expense + ' Tk',
      icon: 'bi-person-lines-fill',
      bg: 'bg-gradient-warning'
    },
    'Car Expenses': {
      value: profitData.value.car_expense + ' Tk',
      icon: 'bi-tools',
      bg: 'bg-gradient-info'
    },
    'Other Expenses': {
      value: profitData.value.other_expense + ' Tk',
      icon: 'bi-receipt',
      bg: 'bg-gradient-secondary'
    },
    'Total Expenses': {
      value: profitData.value.total_expense + ' Tk',
      icon: 'bi-wallet2',
      bg: 'bg-gradient-danger'
    },
    'Profit': {
      value: profitData.value.profit + ' Tk',
      icon: 'bi-graph-up-arrow',
      bg: 'bg-gradient-success'
    }
  }
})
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-primary fw-bold">📊 Profit Summary</h2>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else-if="error" class="alert alert-danger text-center">
      {{ error }}
    </div>

    <div v-else class="row g-4">
      <div
        v-for="(card, key) in cards"
        :key="key"
        class="col-md-4 col-sm-6"
      >
        <div
          :class="['card text-white shadow-sm h-100', card.bg]"
          style="border-radius: 12px;"
        >
          <div class="card-body d-flex align-items-center">
            <div class="me-3">
              <i :class="['bi', card.icon]" style="font-size: 2.5rem; opacity: 0.85;"></i>
            </div>
            <div>
              <h6 class="card-title mb-1 text-uppercase fw-semibold opacity-75">{{ key }}</h6>
              <h4 class="fw-bold">{{ card.value }}</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-gradient-primary {
  background: linear-gradient(45deg, #1e3c72, #2a5298);
}
.bg-gradient-success {
  background: linear-gradient(45deg, #28a745, #1e7e34);
}
.bg-gradient-info {
  background: linear-gradient(45deg, #17a2b8, #117a8b);
}
.bg-gradient-danger {
  background: linear-gradient(45deg, #dc3545, #a71d2a);
}
.bg-gradient-warning {
  background: linear-gradient(45deg, #ffc107, #e0a800);
  color: #212529 !important;
}
.bg-gradient-secondary {
  background: linear-gradient(45deg, #6c757d, #494f54);
}
</style>
