/* import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import axios from 'axios'

axios.defaults.baseURL = 'http://localhost:8000/api'


createApp(App).mount('#app') */

import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";

const app = createApp(App);
app.use(createPinia());
app.mount("#app");
