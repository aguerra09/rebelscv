import './main.css';
import 'spin.js/spin.css';
import { mount } from 'svelte';
import App from 'views/App.svelte';

mount(App, {
  target: document.getElementById('app')!,
});
