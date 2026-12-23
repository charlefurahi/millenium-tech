import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import { reveal } from './utils/reveal'
import { initClickTracking } from './utils/track'
import { useAuth } from './composables/useAuth'
import '@fontsource/lato/400.css'
import '@fontsource/lato/700.css'
import '@fontsource/lato/900.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import './styles/globals.css'

createApp(App).use(router).directive('reveal', reveal).mount('#app')

initClickTracking()

// Validate any stored login token against the backend once, on load.
// A guest visitor has no token, so this resolves instantly for them.
useAuth().init()
