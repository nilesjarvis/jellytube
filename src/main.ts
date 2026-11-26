import '@fontsource-variable/inter';
import './app.css';
import { mount } from 'svelte';
import App from './App.svelte';

// Windows browsers fall back to Segoe UI (static weights) and render light
// UA widgets/scrollbars regardless of the page theme. app.css compensates
// under html.platform-windows so macOS/Linux rendering stays untouched.
if (/Windows NT/.test(navigator.userAgent)) {
  document.documentElement.classList.add('platform-windows');
}

const app = mount(App, {
  target: document.getElementById('app')!
});

export default app;
