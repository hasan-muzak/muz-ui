import { createMuz } from '@badelellc/ui'
import { createApp } from 'vue'
import config from '../muz.config'
import App from './App.vue'
import './main.css'

createApp(App).use(createMuz(config)).mount('#app')
