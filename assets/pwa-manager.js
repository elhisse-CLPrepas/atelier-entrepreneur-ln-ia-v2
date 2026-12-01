'use strict';
const updateStatus=document.getElementById('lnia-update-status');
const checkButton=document.getElementById('lnia-check');
const applyButton=document.getElementById('lnia-apply');
const versionLabel=document.getElementById('lnia-version');
let registration,refreshing=false;
let hadController=!!navigator.serviceWorker?.controller;
function waiting(){if(registration?.waiting&&navigator.serviceWorker.controller){applyButton.hidden=false;updateStatus.textContent='Nouvelle version téléchargée. Vous pouvez l’appliquer.';return true;}applyButton.hidden=true;return false;}
function observe(worker){if(!worker)return;worker.addEventListener('statechange',()=>{
  if(worker.state==='installed'){if(!waiting())updateStatus.textContent='Application prête pour une consultation hors connexion.';}
  if(worker.state==='redundant')updateStatus.textContent='Téléchargement interrompu. La version active est conservée ; réessayez.';
});}
if('serviceWorker' in navigator){
  navigator.serviceWorker.addEventListener('message',event=>{
    const data=event.data||{};
    if(data.type==='CACHE_PROGRESS')updateStatus.textContent=`Téléchargement : ${data.done}/${data.total} fichiers`;
    if(data.type==='CACHE_ERROR')updateStatus.textContent='Téléchargement impossible. Réessayez avec une connexion stable.';
    if(data.type==='VERSION')versionLabel.textContent='Version active : '+data.version;
  });
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(hadController&&!refreshing){refreshing=true;location.reload();}
    hadController=true;navigator.serviceWorker.controller?.postMessage({type:'GET_VERSION'});
  });
  window.addEventListener('load',async()=>{
    try{
      registration=await navigator.serviceWorker.register('./service-worker.js',{updateViaCache:'none'});
      registration.addEventListener('updatefound',()=>observe(registration.installing));observe(registration.installing);waiting();
      await navigator.serviceWorker.ready;
      navigator.serviceWorker.controller?.postMessage({type:'GET_VERSION'});
      if(!registration.installing&&!waiting())updateStatus.textContent='Application prête pour une consultation hors connexion.';
    }catch{updateStatus.textContent='Préparation hors connexion indisponible. Vérifiez la connexion puis rechargez.';}
  });
  checkButton.addEventListener('click',async()=>{
    if(!navigator.onLine){updateStatus.textContent='Connectez-vous pour rechercher une mise à jour.';return;}
    if(!registration){updateStatus.textContent='Le service de mise à jour se prépare. Réessayez dans un instant.';return;}
    checkButton.disabled=true;updateStatus.textContent='Recherche d’une mise à jour…';
    try{await registration.update();if(!registration.installing&&!waiting())updateStatus.textContent='Aucune nouvelle version détectée.';}
    catch{updateStatus.textContent='Recherche impossible. La version active reste disponible.';}
    finally{checkButton.disabled=false;}
  });
  applyButton.addEventListener('click',()=>{if(!registration?.waiting)return;applyButton.disabled=true;updateStatus.textContent='Application de la mise à jour…';registration.waiting.postMessage({type:'APPLY_UPDATE'});});
}else{checkButton.disabled=true;updateStatus.textContent='Ce navigateur ne permet pas la préparation hors connexion.';}
