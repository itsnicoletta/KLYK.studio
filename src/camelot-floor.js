import { createApp } from 'vue'
import CamelotFloor from './views/CamelotFloor.vue'
import CamelotFloorPrivacy from './views/CamelotFloorPrivacy.vue'
import CamelotFloorTerms from './views/CamelotFloorTerms.vue'
import './styles/style.css'

const app = document.querySelector('#app')
const pages = { privacy: CamelotFloorPrivacy, terms: CamelotFloorTerms }
createApp(pages[app.dataset.page] || CamelotFloor).mount(app)
