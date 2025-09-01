
// import { createApp } from 'vue'
// import App from './App.vue'
// import router from './route'

// const app = createApp(App)
// app.use(router)
// app.mount('#app')

import { createApp } from 'vue'
import App from './App.vue'
import router from './route'
import axios from 'axios'

axios.defaults.baseURL = 'http://127.0.0.1:8000/api'
axios.defaults.headers.common['Accept'] = 'application/json'


import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'

const app = createApp(App)

app.use(router)
app.use(Toast)

app.mount('#app')
