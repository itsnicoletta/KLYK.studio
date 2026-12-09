import { createApp } from 'vue'
import CamelotFloor from './views/CamelotFloor.vue'
import CamelotFloorPrivacy from './views/CamelotFloorPrivacy.vue'
import './styles/style.css'

const app = document.querySelector('#app')
createApp(app.dataset.page === 'privacy' ? CamelotFloorPrivacy : CamelotFloor).mount(app)
