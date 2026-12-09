// Remembers the footer "ai mode" toggle across pages and reloads.
// pageshow also covers pages restored from the back/forward cache.
const toggle = document.getElementById('ai') as HTMLInputElement;
const sync = () => (toggle.checked = !!localStorage.ai);
sync();
onpageshow = sync;
toggle.onchange = () => (toggle.checked ? (localStorage.ai = 1) : delete localStorage.ai);
