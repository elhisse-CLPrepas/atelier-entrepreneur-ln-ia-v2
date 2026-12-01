'use strict';
const installButton=document.getElementById('lnia-install');
const appStatus=document.getElementById('lnia-state');
let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installButton.hidden=false;});
installButton.addEventListener('click',async()=>{if(!installPrompt)return;await installPrompt.prompt();const result=await installPrompt.userChoice;installButton.hidden=true;installPrompt=null;});
window.addEventListener('appinstalled',()=>{installButton.hidden=true;appStatus.textContent='Application installée';});
function connection(){appStatus.textContent=navigator.onLine?'':'Hors connexion · les services IA nécessitent Internet';}
window.addEventListener('online',connection);window.addEventListener('offline',connection);connection();
