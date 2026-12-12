'use strict';
const CACHE='spelling-ninja-v2.0.0';
const SHELL=new URL('./index.html',self.registration.scope).href;
const LOGO=new URL('./Spelling_Ninja_Small.png',self.registration.scope).href;
const REMOTE='https://raw.githubusercontent.com/omogalag/SpellingNinja/refs/heads/main/Spelling_Ninja_Small.png';
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.add(new Request(SHELL,{cache:'reload'}));try{await cache.add(LOGO)}catch{}await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('spelling-ninja-v2.')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET')return;const u=new URL(r.url);const scope=new URL(self.registration.scope);if(r.mode==='navigate'&&u.origin===scope.origin&&(u.pathname===scope.pathname||u.pathname===new URL(SHELL).pathname)){event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(r);if(response.ok){await cache.put(SHELL,response.clone());return response}}catch{}return await cache.match(SHELL)||Response.error()})());return}if(r.url===LOGO||r.url===REMOTE){event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(r);if(cached)return cached;try{const response=await fetch(r);if(response.ok||response.type==='opaque')await cache.put(r,response.clone());return response}catch{return Response.error()}})())}});
