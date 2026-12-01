const theme=document.querySelector('#theme');
function setTheme(light){document.body.classList.toggle('light',light);theme.setAttribute('aria-pressed',String(light));theme.textContent=light?'Dark mode':'Light mode';}
try{setTheme(localStorage.getItem('portfolio-theme')==='light')}catch(e){}
theme.addEventListener('click',()=>{const light=!document.body.classList.contains('light');setTheme(light);try{localStorage.setItem('portfolio-theme',light?'light':'dark')}catch(e){}});
const filters=document.querySelectorAll('[data-filter]');const projects=document.querySelectorAll('.project');
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;projects.forEach(p=>{p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter;if(!p.hidden)count++});document.querySelector('#status').textContent=`Showing ${count} projects`;}));
