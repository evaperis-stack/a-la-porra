// ¡A la porra! Avisos en el móvil. El aviso llega vacío y el texto se elige aquí.
const T={es:['Ya se han destapado las burradas de ayer 💌','Alguien contestó una barbaridad. ¿Quién sería? 👀','Hay sobres por abrir y una pregunta tonta esperándote.','Tu familia ha vuelto a decir tonterías. Ven a votar.','Pregunta tonta nueva. Cuanto menos la pienses, mejor.','Los sobres no se abren solos 💌','Hoy también toca mandarlo todo a la porra 🎉'],
en:['Yesterday’s daft answers are out 💌','Someone wrote something outrageous. Who was it? 👀','There are envelopes to open and a daft question waiting.','Your family has been talking nonsense again. Come and vote.','New daft question. The less you think, the better.','Those envelopes won’t open themselves 💌','Time to say “to heck with it” again 🎉']};
const DOM={es:'¡Hoy hay corona! 👑 ¿Será tuya?',en:'It’s crown day! 👑 Is it yours?'},LISTO={es:'¡Avisos activados! Te espero cada mañana a las 9:00 🎉',en:'Reminders are on! See you every morning at 9:00 am 🎉'};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{
 let d={};try{d=await(await(await caches.open('porra-avisos')).match('datos')).json()}catch(x){}
 const l=d.idioma==='en'?'en':'es',dia=Math.floor(Date.now()/864e5);
 const domingo=new Intl.DateTimeFormat('en',{timeZone:'Europe/Madrid',weekday:'short'}).format(new Date())==='Sun';
 // El aviso de la noche solo le llega a Eva
 const hora=+new Intl.DateTimeFormat('en',{timeZone:'Europe/Madrid',hour:'numeric',hourCycle:'h23'}).format(new Date()),noche=hora>=20||hora<8;
 const texto=Date.now()-(d.activado||0)<18e4?LISTO[l]:noche?'Mira la pregunta de mañana, a ver si te gusta 👀':domingo?DOM[l]:T[l][dia%T[l].length];
 await self.registration.showNotification('¡A la porra!',{body:texto,icon:'icono-sobre.png',tag:'porra',renotify:true,lang:l})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{
 for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true}))if(c.url.startsWith(self.registration.scope)&&'focus'in c)return c.focus();
 return self.clients.openWindow(self.registration.scope)})())});
