import{I as e,J as t,Y as n,Z as r,q as i,z as a}from"./D_9dvEKF.js";import{P as o,f as s}from"./qDl2QvWz.js";import{t as c}from"./CA9W9IIM.js";var l=((e,t={})=>(t.locale??o())===`it`?`Ora sei ${e?.name}`:`You are now ${e?.name}`),u=((e={},t={})=>(t.locale??o())===`it`?`Te stesso`:`Yourself`),d=((e={},t={})=>(t.locale??o())===`it`?`Live ora`:`Live now`),f=((e={},t={})=>(t.locale??o(),`LIVE`)),p=((e={},t={})=>(t.locale??o())===`it`?`Questo pin non è più disponibile.`:`This pin is no longer available.`),m=((e={},t={})=>(t.locale??o())===`it`?`Sei tornato su Base`:`You are back on Base`),h=((e={},t={})=>(t.locale??o())===`it`?`Premium è attivo`:`Premium is active`),ee=[`vendo`,`compro`,`regalo`,`cerco`,`offro`,`incontro`,`segnalo`,`avviso`,`penso`],te=`#17142e`,g={vendo:{id:`vendo`,color:`#2bbb71`,text:{light:`#047c46`,dark:`#2bbb71`},icon:`tag`,defaultDays:14,expiry:`days`,price:!0},compro:{id:`compro`,color:`#28bfd2`,text:{light:`#017885`,dark:`#28bfd2`},icon:`shopping-basket`,defaultDays:14,expiry:`days`},regalo:{id:`regalo`,color:`#f068bc`,text:{light:`#b8338a`,dark:`#f068bc`},icon:`gift`,defaultDays:7,expiry:`days`},cerco:{id:`cerco`,color:`#5b8efe`,text:{light:`#3564d4`,dark:`#5b8efe`},icon:`search`,defaultDays:14,expiry:`days`},offro:{id:`offro`,color:`#a47efc`,text:{light:`#7a52cc`,dark:`#a47efc`},icon:`hand-heart`,defaultDays:30,expiry:`days`},incontro:{id:`incontro`,color:`#ff8e2a`,text:{light:`#a65603`,dark:`#ff8e2a`},icon:`users`,defaultDays:7,expiry:`event`},segnalo:{id:`segnalo`,color:`#f6544b`,text:{light:`#cc2827`,dark:`#f6544b`},icon:`triangle-alert`,defaultDays:180,expiry:`resolved`},avviso:{id:`avviso`,color:`#fbcb2f`,text:{light:`#846804`,dark:`#fbcb2f`},icon:`megaphone`,defaultDays:7,expiry:`days`},penso:{id:`penso`,color:`#afe04e`,text:{light:`#567501`,dark:`#afe04e`},icon:`message-circle`,defaultDays:2,expiry:`days`}},ne=ee.map(e=>g[e]);function _(e){return typeof e==`string`&&ee.includes(e)}var re=[`spam`,`offensive`,`danger`,`personal`,`other`],v=class extends Error{code;constructor(e,t){super(t),this.name=`PindlError`,this.code=e}},ie=1e3,ae=/[̀-ͯ]/g;function y(e){return e.normalize(`NFD`).replace(ae,``).toLowerCase().replace(/\s+/g,` `).trim()}function b(e){return y(e).replace(/[^a-z0-9]/g,``).slice(0,30)}function oe(e){let t=[];for(let n of e.matchAll(/#([\p{L}\p{N}_]+)/gu)){let e=b(n[1]);e&&!t.includes(e)&&t.push(e)}return t}function se(e=[],...t){let n=[],r=e=>{e&&!n.includes(e)&&n.length<5&&n.push(e)};return e.forEach(e=>r(b(e))),t.forEach(e=>e&&oe(e).forEach(r)),n}function ce(e){return e.replace(/[\r\n\t]+/g,` `).replace(/\s+/g,` `).trim()}function le(e){return e.length?` ${e.join(` `)} `:``}function ue(e){return e.split(` `).filter(Boolean)}var de=/(?:^|[^\p{L}\p{N}_@])@([\p{L}\p{N}_.'’-]{2,40})/gu;function x(e){return y(e).replace(/\s+/g,`_`).replace(/[.'’-]+$/,``)}function fe(e){let t=new Set;for(let n of e.matchAll(de))t.add(x(n[1]));return[...t]}function pe(e,t){let n=y(e);return t.length?`${n} ${t.map(e=>`#${e}`).join(` `)}`:n}var me=[/\b(?:via|viale|corso|piazza|piazzetta|largo|vicolo|strada|lungo ?po)\s+[\p{L}. ']{2,40}?\s*,?\s*(?:n\.?\s*|numero\s+|civico\s+)?\d{1,4}\b|\b(?:citofono|interno\s+\d+|scala\s+[a-z]\b|(?:primo|secondo|terzo|quarto|quinto|ultimo)\s+piano|piano\s+\d+|civico\s+\d+)/iu,/\b\d{1,4}[a-z]?\s+[\p{L}. ']{2,40}?\s+(?:street|st|road|rd|avenue|ave|lane|ln|drive|dr|place|pl|square|sq|terrace|way|close|crescent)\b|\b(?:flat|apartment|apt|unit)\s+\d+|\b(?:first|second|third|fourth|fifth|top)\s+floor\b|\bbuzzer\b/iu];function he(e){return me.some(t=>t.test(e))}var ge=6371008.8,S=Math.PI/180,C=111320;function _e(e,t){let n=(t.lat-e.lat)*S,r=(t.lng-e.lng)*S,i=Math.sin(n/2)**2+Math.cos(e.lat*S)*Math.cos(t.lat*S)*Math.sin(r/2)**2;return 2*ge*Math.asin(Math.min(1,Math.sqrt(i)))}function ve(e,t,n){let r=t*Math.cos(n)/C,i=t*Math.sin(n)/(C*Math.cos(e.lat*S));return{lng:e.lng+i,lat:e.lat+r}}function w(e,t){return e.lng>=t[0]&&e.lng<=t[2]&&e.lat>=t[1]&&e.lat<=t[3]}function ye(e){return{lng:Math.round(e.lng*1e6)/1e6,lat:Math.round(e.lat*1e6)/1e6}}function be(e,t,n=64){let r=[];for(let i=0;i<=n;i++){let a=ve(e,t,i/n*2*Math.PI);r.push([a.lng,a.lat])}return r}var xe=2e3,Se=Math.PI/180,T=90/C;function Ce(e){let t=(e+.5)*T;return 90/(C*Math.cos(t*Se))}function E(e){let t=Math.floor(e.lat/T),n=Ce(t),r=Math.floor(e.lng/n);return{id:`${t}:${r}`,row:t,col:r,center:{lng:(r+.5)*n,lat:(t+.5)*T}}}function we(e){return e>0?Math.min(xe,Math.max(150,Math.round(e))):0}function Te(e){let t=1779033703,n=3144134277,r=1013904242,i=2773480762;for(let a=0;a<e.length;a++){let o=e.charCodeAt(a);t=n^Math.imul(t^o,597399067),n=r^Math.imul(n^o,2869860233),r=i^Math.imul(r^o,951274213),i=t^Math.imul(i^o,2716044179)}return t=Math.imul(r^t>>>18,597399067),n=Math.imul(i^n>>>22,2869860233),r=Math.imul(t^r>>>17,951274213),i=Math.imul(n^i>>>19,2716044179),t^=n^r^i,[t>>>0,(n^t)>>>0,(r^t)>>>0,(i^t)>>>0]}function D(e,t,n,r){let i=we(t);if(i===0)return{position:ye(e),radius:0};let a=E(e),[o,s]=Te(`${r}|${n}|${a.id}`),c=o/4294967296*2*Math.PI,l=i/2*Math.sqrt(s/4294967296);return{position:ye(ve(a.center,l,c)),radius:i}}function Ee(e){return E(e).id}function De(e,t){if(!t)return!1;let[n,r]=t.split(`:`).map(Number);if(!Number.isFinite(n)||!Number.isFinite(r))return!1;let i=E(e);if(Math.abs(i.row-n)>1)return!1;let a=(r+.5)*Ce(n);return Math.abs(i.center.lng-a)*C*Math.cos(i.center.lat*Se)<=135}var O={verbs:[],q:``,tags:[],time:`any`,source:`all`,board:null};function Oe(e){return e.verbs.length>0||e.q.trim()!==``||e.tags.length>0||e.time!==`any`||e.source!==`all`||e.board!==null}function k(e){let t=[],n=[];for(let r of e.split(/\s+/))if(r){if(r.startsWith(`#`)){let e=b(r);e&&n.push(e)}else{let e=y(r);e&&t.push(e)}}return{words:t,tagPrefixes:n}}var A=86400;function j(e){let{words:t,tagPrefixes:n}=k(e.q);return t.length>0||n.length>0||e.tags.length>0}function ke(e){let t=new Date(e*1e3);t.setHours(0,0,0,0);let n=Math.floor(t.getTime()/1e3);return{start:n,end:n+A}}function Ae(e,t){let n=[`all`,[`>`,[`get`,`expires`],t.now]];e.verbs.length&&n.push([`in`,[`get`,`verb`],[`literal`,[...e.verbs]]]);let{words:r,tagPrefixes:i}=k(e.q);if(!e.board&&!j(e)&&n.push([`==`,[`get`,`only`],0]),r.length||i.length){let e=[`all`];for(let t of r)e.push([`in`,t,[`get`,`q`]]);for(let t of i)e.push([`in`,` ${t}`,[`get`,`tags`]]);t.descriptionHits?.length?n.push([`any`,e,[`in`,[`get`,`id`],[`literal`,[...t.descriptionHits]]]]):n.push(e)}for(let t of e.tags)n.push([`in`,` ${t} `,[`get`,`tags`]]);if(e.time!==`any`){let{start:r,end:i}=ke(t.now);e.time===`today`?n.push([`any`,[`>=`,[`get`,`created`],r],[`all`,[`>`,[`get`,`starts`],0],[`<`,[`get`,`starts`],i]]]):e.time===`week`?n.push([`any`,[`>=`,[`get`,`created`],t.now-7*A],[`all`,[`>`,[`get`,`starts`],0],[`<`,[`get`,`starts`],t.now+7*A]]]):e.time===`live`?n.push([`all`,[`>`,[`get`,`starts`],0],[`<=`,[`get`,`starts`],t.now],[`>`,[`get`,`ends`],t.now]]):n.push([`>`,[`get`,`ends`],t.now])}return e.source!==`all`&&n.push([`==`,[`get`,`kind`],e.source]),e.board&&n.push([`==`,[`get`,`board`],e.board]),n}function je(e,t,n){if(!(e.expires>n.now)||t.verbs.length&&!t.verbs.includes(e.verb))return!1;let{words:r,tagPrefixes:i}=k(t.q);if(!t.board&&!j(t)&&e.only||(r.length||i.length)&&!(r.every(t=>e.q.includes(t))&&i.every(t=>e.tags.includes(` ${t}`)))&&!n.descriptionHits?.includes(e.id))return!1;for(let n of t.tags)if(!e.tags.includes(` ${n} `))return!1;if(t.time!==`any`){let{start:r,end:i}=ke(n.now);if(t.time===`today`){if(!(e.created>=r||e.starts>0&&e.starts<i))return!1}else if(t.time===`week`){if(!(e.created>=n.now-7*A||e.starts>0&&e.starts<n.now+7*A))return!1}else if(t.time===`live`){if(!(e.starts>0&&e.starts<=n.now&&e.ends>n.now))return!1}else if(!(e.ends>n.now))return!1}return!(t.source!==`all`&&e.kind!==t.source||t.board&&e.board!==t.board)}function Me(e,t=new URLSearchParams){return e.verbs.length&&t.set(`v`,e.verbs.join(`,`)),e.q.trim()&&t.set(`q`,e.q.trim()),e.tags.length&&t.set(`tag`,e.tags.join(`,`)),e.time!==`any`&&t.set(`t`,e.time),e.source!==`all`&&t.set(`s`,e.source),e.board&&t.set(`lista`,e.board),t}function Ne(e){let t=e.get(`t`),n=e.get(`s`);return{verbs:(e.get(`v`)??``).split(`,`).filter(_),q:e.get(`q`)??``,tags:(e.get(`tag`)??``).split(`,`).map(b).filter(Boolean),time:t===`live`||t===`today`||t===`week`||t===`upcoming`?t:`any`,source:n===`individual`||n===`business`?n:`all`,board:e.get(`lista`)||e.get(`b`)||null}}function Pe(e){return[`v`,`q`,`tag`,`t`,`s`,`lista`,`b`].some(t=>e.has(t))}var Fe=14400;function Ie(e,t,n){return!e||!t?null:n>=t?`over`:n>=e?`live`:e-n<=3600?`soon`:`later`}function Le(e,t,n){return Ie(e,t,n)===`live`}var M={base:{activePins:10,maxDays:7,samePlace:!1,highlights:0},premium:{activePins:100,maxDays:365,samePlace:!0,highlights:10}},Re={amount:4,currency:`EUR`,period:`month`};function ze(e){return M[e===`premium`?`premium`:`base`]}var Be=86400;function Ve(e){if(!e||typeof e!=`object`)return!1;let{lng:t,lat:n}=e;return typeof t==`number`&&typeof n==`number`&&Number.isFinite(t)&&Number.isFinite(n)&&Math.abs(t)<=180&&Math.abs(n)<=90}function He(e){let t={...e};return typeof t.title==`string`&&(t.title=ce(t.title)),typeof t.description==`string`&&(t.description=t.description.trim(),t.description||delete t.description),(t.tags!==void 0||t.title!==void 0||t.description!==void 0)&&(t.tags=se(t.tags??[],t.title,t.description)),t}function Ue(e,t,n=!1,r=M.base.maxDays){let i=[],a=t=>e[t]!==void 0;if(n&&!a(`verb`)||_(e.verb)||i.push({field:`verb`,code:`required`}),!n||a(`title`)){let t=e.title??``;t.trim()?[...t].length>60?i.push({field:`title`,code:`too_long`}):/[\r\n]/.test(t)&&i.push({field:`title`,code:`one_line`}):i.push({field:`title`,code:`required`})}if(a(`description`)&&[...e.description??``].length>1e3&&i.push({field:`description`,code:`too_long`}),a(`tags`)){let t=e.tags??[];t.length>5&&i.push({field:`tags`,code:`too_many`}),t.some(e=>!/^[a-z0-9]+$/.test(e)||e.length>30)&&i.push({field:`tags`,code:`invalid`})}if(a(`photos`)&&(e.photos??[]).length>10&&i.push({field:`photos`,code:`too_many`}),n&&!a(`point`)||Ve(e.point)||i.push({field:`point`,code:`required`}),!n||a(`radius`)){let t=e.radius??0;(typeof t!=`number`||t<0||t>0&&(t<150||t>2e3))&&i.push({field:`radius`,code:`out_of_range`})}if(a(`price`)&&!(typeof e.price==`number`&&e.price>=0&&e.price<1e7)&&i.push({field:`price`,code:`invalid`}),a(`durationDays`)){let t=e.durationDays;typeof t==`number`&&t>=1&&t<=r||i.push({field:`durationDays`,code:`out_of_range`})}return(a(`starts`)||a(`ends`)||e.verb===`incontro`&&!n)&&(typeof e.starts==`number`?typeof e.ends==`number`?e.ends<=e.starts?i.push({field:`ends`,code:`before_start`}):e.ends-e.starts>14400?i.push({field:`ends`,code:`too_long`}):e.starts>t+r*Be?i.push({field:`starts`,code:`too_far`}):e.ends<=t&&i.push({field:`starts`,code:`in_past`}):i.push({field:`ends`,code:`required`}):i.push({field:`starts`,code:`required`})),i}function N(e,t,n={},r=M.base.maxDays){let i=g[e];if(i.expiry===`event`&&n.starts)return n.ends??n.starts+10800;let a=t+Math.min(r,Math.max(1,n.durationDays??i.defaultDays))*Be;return n.ends&&n.ends>a?n.ends:a}function P(e){let t=[];if(!e||typeof e!=`object`)return[{field:``,code:`not_an_object`}];let n=e,r=e=>typeof e==`string`&&e.length>0,i=e=>typeof e==`number`&&Number.isFinite(e);r(n.id)||t.push({field:`id`,code:`required`}),_(n.verb)||t.push({field:`verb`,code:`invalid`}),(!r(n.title)||[...n.title??``].length>60||/[\r\n]/.test(n.title??``))&&t.push({field:`title`,code:`invalid`}),n.description!==void 0&&(typeof n.description!=`string`||[...n.description].length>1e3)&&t.push({field:`description`,code:`invalid`}),(!Array.isArray(n.tags)||n.tags.length>5||n.tags.some(e=>typeof e!=`string`||!/^[a-z0-9]+$/.test(e)||e.length>30))&&t.push({field:`tags`,code:`invalid`}),n.photos!==void 0&&(!Array.isArray(n.photos)||n.photos.length>10)&&t.push({field:`photos`,code:`invalid`}),Ve(n.position)||t.push({field:`position`,code:`invalid`}),(!i(n.radius)||n.radius<0||n.radius>2e3||n.radius>0&&n.radius<150)&&t.push({field:`radius`,code:`invalid`});for(let e of[`createdAt`,`updatedAt`,`expiresAt`,`confirmations`])i(n[e])||t.push({field:e,code:`invalid`});return n.status!==`published`&&n.status!==`pending`&&n.status!==`closed`&&t.push({field:`status`,code:`invalid`}),n.kind!==`individual`&&n.kind!==`business`&&t.push({field:`kind`,code:`invalid`}),n.author&&r(n.author.name)||t.push({field:`author`,code:`invalid`}),n.contact!==`chat`&&n.contact!==`comments`&&n.contact!==`none`&&t.push({field:`contact`,code:`invalid`}),n.commentPhotos!==void 0&&typeof n.commentPhotos!=`boolean`&&t.push({field:`commentPhotos`,code:`invalid`}),n.highlighted!==void 0&&typeof n.highlighted!=`boolean`&&t.push({field:`highlighted`,code:`invalid`}),t}var We=86400,Ge=1e4;function Ke(e,t){let n=Math.max(0,(t-e.createdAt)/We),r=Math.round(100*Math.exp(-n/10));return(e.highlighted?Ge:0)+r+8*Math.min(e.confirmations,25)}function qe(e,t){return{id:e.id,verb:e.verb,title:e.title,tags:le(e.tags),q:pe(e.title,e.tags),kind:e.kind,board:e.board??``,only:e.board&&!e.alsoOnMap?1:0,score:Ke(e,t),hl:+!!e.highlighted,here:1,votes:e.confirmations,created:e.createdAt,expires:e.expiresAt,starts:e.starts??0,ends:e.ends??(e.starts?e.starts+10800:0),radius:e.radius}}function Je(e,t){return{type:`Feature`,geometry:{type:`Point`,coordinates:[e.position.lng,e.position.lat]},properties:qe(e,t)}}function Ye(e,t){let n=[],r=new Map;for(let i of e){let e=Je(i,t);n.push(e);let a=e.geometry.coordinates.join(`,`),o=r.get(a);o?o.push(e):r.set(a,[e])}for(let e of r.values())if(e.length>1)for(let t of e)t.properties.here=e.length;return{type:`FeatureCollection`,features:n}}function F(e=Date.now()){let t=new Uint8Array(16);crypto.getRandomValues(t);let n=BigInt(Math.floor(e));t[0]=Number(n>>40n&255n),t[1]=Number(n>>32n&255n),t[2]=Number(n>>24n&255n),t[3]=Number(n>>16n&255n),t[4]=Number(n>>8n&255n),t[5]=Number(n&255n),t[6]=t[6]&15|112,t[8]=t[8]&63|128;let r=Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``);return`${r.slice(0,8)}-${r.slice(8,12)}-${r.slice(12,16)}-${r.slice(16,20)}-${r.slice(20)}`}function Xe(e=24){let t=new Uint8Array(e);return crypto.getRandomValues(t),Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)}function I(){return Math.floor(Date.now()/1e3)}var L=86400;function Ze(e){return y(e).replace(/['’.]/g,``).replace(/[^\p{L}\p{N}]+/gu,` `).trim()}function Qe(){return{pins:{},boards:{},pinOwners:{},boardOwners:{},confirms:{},reports:{},comments:{},commentOwners:{},notifications:{}}}function $e(e){let t=Qe();for(let n of e.pins)t.pins[n.id]=n;for(let n of e.boards)t.boards[n.id]=n;return Object.assign(t.pinOwners,e.pinOwners),Object.assign(t.boardOwners,e.boardOwners),Object.assign(t.confirms,e.confirms),Object.assign(t.reports,e.reports),Object.assign(t.comments,e.comments),Object.assign(t.commentOwners,e.commentOwners),Object.assign(t.notifications,e.notifications),t}var et=class{state;privacyKey;clock;onChange;constructor(e,t){this.state=e,this.privacyKey=t.privacyKey,this.clock=t.now??(()=>Math.floor(Date.now()/1e3)),this.onChange=t.onChange}now(){return this.clock()}emit(e=[],t=[],n=!1,r=!1){(e.length||t.length||n||r)&&this.onChange?.({pins:e,boards:t,all:n,meta:r})}notifyAccount(e,t,n){if(!e||e===t.id)return;let r=this.state.notifications[e]??=[];r.unshift({...n,id:F(),createdAt:this.now(),read:!1}),r.length>100&&(r.length=100)}about(e){return{pin:e.id,verb:e.verb,title:e.title}}listNotifications(e){if(!e.name)return[];this.sweep();let t=this.now(),n=this.state.notifications[e.id]??=[],r=!1;for(let i of this.ownPins(e))i.status===`published`&&g[i.verb].expiry!==`event`&&(i.expiresAt-t>2*L||i.expiresAt<=t||n.some(e=>e.kind===`expiring`&&e.pin===i.id&&e.expiresAt===i.expiresAt)||(n.unshift({...this.about(i),id:F(),kind:`expiring`,expiresAt:i.expiresAt,createdAt:t,read:!1}),r=!0));let i=n.filter(e=>e.createdAt>t-30*L).slice(0,100);return i.length!==n.length&&(r=!0),this.state.notifications[e.id]=i,r&&this.emit([],[],!1,!0),i.map(e=>({...e}))}markNotificationsRead(e,t){let n=this.state.notifications[e.id];if(!n)return;let r=!1;for(let e of n)e.read||t&&!t.includes(e.id)||(e.read=!0,r=!0);r&&this.emit([],[],!1,!0)}sweep(){let e=this.now(),t=[];for(let n of Object.values(this.state.pins))n.status!==`closed`&&n.expiresAt<=e&&(n.status=`closed`,n.closedReason=`expired`,n.closedAt=n.expiresAt,delete n.highlighted,t.push(n.id)),n.status===`closed`&&(n.closedAt??n.expiresAt)+30*L<=e&&(delete this.state.pins[n.id],delete this.state.pinOwners[n.id],delete this.state.confirms[n.id],delete this.state.reports[n.id],delete this.state.comments[n.id],t.push(n.id));this.emit(t)}isOwner(e,t){return this.state.pinOwners[e]===t.id}canManageBoard(e,t){return!e||!this.state.boards[e]?!1:this.state.boardOwners[e]===t.id}canPostTo(e,t){let n=this.state.boards[e];return n?n.contributions!==`owner`||this.canManageBoard(e,t):!1}detail(e,t){return{...e,mine:this.isOwner(e.id,t),confirmedByMe:this.state.confirms[e.id]?.includes(t.id)??!1}}features(e={}){this.sweep();let t=[];for(let n of Object.values(this.state.pins))n.status===`published`&&(e.board&&n.board!==e.board||t.push(n));return Ye(t,this.now())}getPin(e,t){this.sweep();let n=this.state.pins[e];return!n||n.status!==`published`&&!this.isOwner(e,t)&&!this.canManageBoard(n.board,t)?null:this.detail(n,t)}ownPins(e){return this.sweep(),Object.values(this.state.pins).filter(t=>this.isOwner(t.id,e)).sort((e,t)=>t.updatedAt-e.updatedAt)}searchDescriptions(e,t){let n=y(e).split(` `).filter(e=>e&&!e.startsWith(`#`));if(!n.length)return[];let r=[];for(let e of Object.values(this.state.pins)){if(e.status!==`published`||!e.description||t&&!w(e.position,t))continue;let i=y(e.description);n.every(e=>i.includes(e))&&r.push(e.id)}return r}previewPosition(e,t,n){return D(e,t,n.id,this.privacyKey)}requirePin(e){let t=this.state.pins[e];if(!t)throw new v(`not_found`,`Pin not found`);return t}requireOwner(e,t){let n=this.requirePin(e);if(!this.isOwner(e,t))throw new v(`forbidden`,`Not your pin`);return n}checkBoardRules(e,t){if(!e)return;let n=this.state.boards[e];if(!n)throw new v(`board_not_found`,`List not found`);if(n.verbs.length&&!n.verbs.includes(t))throw new v(`board_verb`,`This verb is not accepted by the list`);return n}rules(e){return ze(e.plan)}activeOwn(e,t){return Object.values(this.state.pins).filter(n=>n.id!==t&&n.status!==`closed`&&this.isOwner(n.id,e))}requireRoom(e){let t=this.rules(e).activePins;if(this.activeOwn(e).length>=t)throw new v(`limit_reached`,`At most ${t} active pins`)}placeFor(e,t,n){let r=this.activeOwn(t,n).find(t=>t.radius===0==(e.radius===0)&&_e(t.position,e.position)<25);if(!r)return e;if(!this.rules(t).samePlace)throw new v(`same_place`,`You already have an active pin here`);return{position:{...r.position},radius:e.radius}}createPin(e,t){let n=this.now(),r=He(e),i=this.rules(t),a=Ue(r,n,!1,i.maxDays);if(a.length)throw new v(`invalid`,a.map(e=>`${e.field}:${e.code}`).join(` `));let o=this.checkBoardRules(r.board,r.verb);if(o&&!this.canPostTo(o.id,t))throw new v(`board_closed`,`Only the owner adds pins to this list`);let s=!!o&&o.contributions===`approval`&&!this.canManageBoard(o.id,t);this.requireRoom(t);let c=this.placeFor(D(r.point,r.radius,t.id,this.privacyKey),t);g[r.verb].expiry;let l={id:F(),verb:r.verb,title:r.title,tags:r.tags??[],position:c.position,radius:c.radius,createdAt:n,updatedAt:n,expiresAt:N(r.verb,n,r,i.maxDays),status:s?`pending`:`published`,kind:`individual`,author:{name:t.name},contact:r.contact??(o||r.verb===`segnalo`||r.verb===`penso`?`comments`:`chat`),confirmations:0};return r.description&&(l.description=r.description),r.photos?.length&&(l.photos=r.photos),r.commentPhotos&&(l.commentPhotos=!0),g[r.verb].price&&r.price!==void 0&&(l.price=r.price),r.starts&&r.ends&&(l.starts=r.starts,l.ends=r.ends),o&&(l.board=o.id,r.alsoOnMap&&(l.alsoOnMap=!0)),this.state.pins[l.id]=l,this.state.pinOwners[l.id]=t.id,s&&o&&this.notifyAccount(this.state.boardOwners[o.id],t,{...this.about(l),kind:`pending`,by:t.name,board:o.id,boardName:o.name}),this.emit([l.id]),this.detail(l,t)}updatePin(e,t,n){let r=this.now(),i=this.requireOwner(e,n),a={...t,verb:t.verb??i.verb};a.tags===void 0&&(a.title!==void 0||a.description!==void 0)&&(a.tags=i.tags);let o=He(a),s=`starts`in t||`ends`in t;!s&&i.starts&&(o.starts=i.starts,o.ends=i.ends??i.starts+10800);let c=this.rules(n),l=Ue(o,r,!0,c.maxDays);if(l.length)throw new v(`invalid`,l.map(e=>`${e.field}:${e.code}`).join(` `));let u=null,d=o.radius??i.radius;if(o.point)u=D(o.point,d,n.id,this.privacyKey);else if(d!==i.radius){if(i.radius===0)u=D(i.position,d,n.id,this.privacyKey);else if(d>i.radius)u={position:i.position,radius:d};else throw new v(`point_required`,`Place the pin again to change its area`)}u&&i.status!==`closed`&&(u=this.placeFor(u,n,e)),this.checkBoardRules(i.board,o.verb??i.verb);let f=g[i.verb].expiry===`event`;if(_(o.verb)&&(i.verb=o.verb),o.title!==void 0&&(i.title=o.title),t.description!==void 0&&(o.description?i.description=o.description:delete i.description),o.tags!==void 0&&(i.tags=o.tags),o.photos!==void 0&&(o.photos.length?i.photos=o.photos:delete i.photos),u&&(i.position=u.position,i.radius=u.radius),g[i.verb].price?`price`in t&&(t.price===void 0?delete i.price:i.price=t.price):delete i.price,o.contact&&(i.contact=o.contact),t.commentPhotos!==void 0&&(t.commentPhotos?i.commentPhotos=!0:delete i.commentPhotos),i.board&&t.alsoOnMap!==void 0&&(t.alsoOnMap?i.alsoOnMap=!0:delete i.alsoOnMap),s&&(o.starts&&o.ends?(i.starts=o.starts,i.ends=o.ends):(delete i.starts,delete i.ends)),g[i.verb].expiry===`event`){if(!i.starts)throw new v(`invalid`,`starts:required`);i.expiresAt=N(i.verb,r,{starts:i.starts,ends:i.ends},c.maxDays)}else o.durationDays!==void 0||f?i.expiresAt=N(i.verb,r,{durationDays:o.durationDays,ends:i.ends},c.maxDays):i.ends&&i.ends>i.expiresAt&&(i.expiresAt=i.ends);return i.updatedAt=r,this.emit([e]),this.detail(i,n)}closePin(e,t,n){let r=this.requireOwner(e,n),i=this.now();return r.status=`closed`,r.closedReason=t,r.closedAt=i,r.updatedAt=i,delete r.highlighted,this.emit([e]),this.detail(r,n)}deletePin(e,t){this.requireOwner(e,t),delete this.state.pins[e],delete this.state.pinOwners[e],delete this.state.confirms[e],delete this.state.reports[e],delete this.state.comments[e],this.emit([e])}setHighlight(e,t,n){let r=this.requireOwner(e,n);if(t&&!r.highlighted){let t=this.rules(n).highlights;if(!t)throw new v(`premium_required`,`Highlighting is part of Premium`);if(r.status!==`published`)throw new v(`closed`,`Only a published pin can be highlighted`);if(this.activeOwn(n,e).filter(e=>e.highlighted).length>=t)throw new v(`highlight_limit`,`At most ${t} highlighted pins`);r.highlighted=!0}else t||delete r.highlighted;return this.emit([e]),this.detail(r,n)}clearHighlights(e){let t=Object.values(this.state.pins).filter(t=>t.highlighted&&this.isOwner(t.id,e));for(let e of t)delete e.highlighted;this.emit(t.map(e=>e.id))}renewPin(e,t){let n=this.requireOwner(e,t),r=this.now(),i=g[n.verb];if(n.closedReason===`rejected`||n.closedReason===`removed`)throw new v(`removed_by_owner`,`The owner of the list took this pin out`);if(i.expiry===`event`)throw new v(`not_renewable`,`An event ends when it ends: edit its date instead`);let a=n.status===`closed`;a&&(this.requireRoom(t),this.placeFor({position:n.position,radius:n.radius},t,e));let o=Math.min(i.defaultDays,this.rules(t).maxDays);n.expiresAt=Math.max(a?0:n.expiresAt,r+o*L);let s=n.board?this.state.boards[n.board]:void 0,c=!!s&&s.contributions===`approval`&&!this.canManageBoard(s.id,t);return n.status=n.status===`pending`||n.status===`closed`&&c?`pending`:`published`,delete n.closedReason,delete n.closedAt,n.updatedAt=r,this.emit([e]),this.detail(n,t)}toggleConfirm(e,t){let n=this.requirePin(e);if(this.isOwner(e,t))throw new v(`own_pin`,`You cannot confirm your own pin`);if(n.status!==`published`)throw new v(`closed`,`The pin is not published`);let r=this.state.confirms[e]??=[],i=r.indexOf(t.id);return i>=0?(r.splice(i,1),n.confirmations=Math.max(0,n.confirmations-1)):(r.push(t.id),n.confirmations+=1),this.emit([e]),this.detail(n,t)}listComments(e,t){return this.getPin(e,t)?[...this.state.comments[e]??[]]:[]}addComment(e,t,n){let r=this.getPin(e,n);if(!r)throw new v(`not_found`,`Pin not found`);if(r.status!==`published`)throw new v(`closed`,`The pin is closed`);let i=String(t?.text??``).trim(),a=Array.isArray(t?.photos)?t.photos.filter(e=>typeof e==`string`&&e.length>0):[];if(a.length&&!r.commentPhotos)throw new v(`invalid`,`comment:photos_off`);if(a.length>4)throw new v(`invalid`,`comment:too_many_photos`);if(!i&&!a.length)throw new v(`invalid`,`comment:required`);if([...i].length>500)throw new v(`invalid`,`comment:too_long`);let o={id:F(),author:{name:n.name},text:i,createdAt:this.now()};a.length&&(o.photos=a);let s=this.state.comments[e]??[];(this.state.comments[e]??=[]).push(o),this.state.commentOwners[o.id]=n.id;let c=this.state.pinOwners[e],l=i.slice(0,120);this.notifyAccount(c,n,{...this.about(r),kind:`comment`,by:n.name,text:l});let u=new Set(fe(i));if(u.size){let e=new Map;c&&e.set(c,r.author.name);for(let t of s){let n=this.state.commentOwners[t.id];n&&e.set(n,t.author.name)}for(let[t,i]of e)t!==c&&u.has(x(i))&&this.notifyAccount(t,n,{...this.about(r),kind:`mention`,by:n.name,text:l})}return this.emit([e]),o}reportPin(e,t,n){let r=this.getPin(e,n);if(!r)throw new v(`not_found`,`Pin not found`);if(!n.name.trim())throw new v(`forbidden`,`An account is needed to report`);if(r.mine)throw new v(`own_pin`,`You cannot report your own pin`);if(!re.includes(t?.reason))throw new v(`invalid`,`report:reason`);let i=String(t.note??``).trim();if([...i].length>500)throw new v(`invalid`,`report:too_long`);let a=this.state.reports[e]??=[];a.some(e=>e.by===n.id)||(a.push({by:n.id,reason:t.reason,...i?{note:i}:{},createdAt:this.now()}),this.emit([e]))}importSharedPin(e,t){let n=this.state.pins[e.id];if(n)return this.detail(n,t);if(P(e).length)throw new v(`invalid`,`Invalid shared pin`);return this.state.pins[e.id]=e,this.emit([e.id]),this.detail(e,t)}boardCounts(){let e=new Map;for(let t of Object.values(this.state.pins)){if(!t.board||t.status===`closed`)continue;let n=e.get(t.board);n||e.set(t.board,n={published:0,pending:0}),t.status===`published`?n.published++:n.pending++}return e}boardDetail(e,t,n=this.boardCounts()){let r=this.canManageBoard(e.id,t),i=n.get(e.id);return{...e,canManage:r,canPost:this.canPostTo(e.id,t),pinCount:i?.published??0,pendingCount:r?i?.pending??0:0}}getBoard(e,t){this.sweep();let n=this.state.boards[e];return n?this.boardDetail(n,t):null}getBoards(e,t){let n=this.boardCounts();return[...new Set(e)].flatMap(e=>this.state.boards[e]?[this.boardDetail(this.state.boards[e],t,n)]:[])}ownBoards(e){this.sweep();let t=this.boardCounts();return Object.values(this.state.boards).filter(t=>this.canManageBoard(t.id,e)).sort((e,t)=>t.createdAt-e.createdAt).map(n=>this.boardDetail(n,e,t))}searchBoards(e,t,n=50){let r=Ze(e).split(` `).filter(Boolean);if(!r.length)return[];let i=r.join(` `),a=this.boardCounts(),o=[],s=(e,t)=>e.some(e=>e.startsWith(t));for(let e of Object.values(this.state.boards)){let t=Ze(e.name),n=t.split(` `),c=[...n,...Ze(`${e.description??``} ${e.owner.name}`).split(` `)];if(!r.every(e=>s(c,e)))continue;let l=t.startsWith(i)?0:r.every(e=>s(n,e))?1:2;o.push({board:e,rank:l,pins:a.get(e.id)?.published??0})}return o.sort((e,t)=>e.rank-t.rank||t.pins-e.pins||e.board.name.localeCompare(t.board.name)),o.slice(0,Math.max(1,n)).map(e=>this.boardDetail(e.board,t,a))}boardsNearby(e,t,n=50){this.sweep();let r=new Map;for(let t of Object.values(this.state.pins))t.board&&t.status===`published`&&this.state.boards[t.board]&&w(t.position,e)&&r.set(t.board,(r.get(t.board)??0)+1);let i=this.boardCounts(),a=[...r.entries()].sort((e,t)=>t[1]-e[1]||(i.get(t[0])?.published??0)-(i.get(e[0])?.published??0));return{total:a.length,boards:a.slice(0,Math.max(1,n)).map(([e,n])=>({...this.boardDetail(this.state.boards[e],t,i),pinsHere:n}))}}cleanBoardDraft(e){let t=e.name?.replace(/\s+/g,` `).trim()??``;if(!t||t.length>60)throw new v(`invalid`,`name:required`);let n=e.contributions===`approval`||e.contributions===`owner`?e.contributions:`open`,r=typeof e.photo==`string`?e.photo.trim():``;if(r.length>2e5)throw new v(`invalid`,`photo:too_large`);return{name:t,description:e.description?.trim().slice(0,500)||void 0,verbs:[...new Set((e.verbs??[]).filter(_))],contributions:n,photo:r||void 0}}createBoard(e,t){if(!t.name.trim())throw new v(`forbidden`,`A name is needed to create a list`);let n=this.cleanBoardDraft(e),r={id:F(),...n,owner:{name:t.name},createdAt:this.now()};return r.description||delete r.description,r.photo||delete r.photo,this.state.boards[r.id]=r,this.state.boardOwners[r.id]=t.id,this.emit([],[r.id]),this.boardDetail(r,t)}updateBoard(e,t,n){let r=this.state.boards[e];if(!r)throw new v(`board_not_found`,`List not found`);if(!this.canManageBoard(e,n))throw new v(`forbidden`,`Not your list`);Object.assign(r,this.cleanBoardDraft(t)),r.description||delete r.description,r.photo||delete r.photo;let i=[];if(r.contributions!==`approval`)for(let t of Object.values(this.state.pins))t.board===e&&t.status===`pending`&&(t.status=`published`,i.push(t.id));return this.emit(i,[e]),this.boardDetail(r,n)}boardPins(e,t){this.sweep();let n=this.canManageBoard(e,t);return Object.values(this.state.pins).filter(t=>t.board===e&&(t.status===`published`||n&&t.status===`pending`)).sort((e,t)=>t.createdAt-e.createdAt)}requireManager(e,t){let n=this.state.boards[e];if(!n)throw new v(`board_not_found`,`List not found`);if(!this.canManageBoard(e,t))throw new v(`forbidden`,`Not your list`);return n}reviewPins(e,t,n,r){this.requireManager(e,r);let i=this.now(),a=[];for(let o of t){let t=this.state.pins[o];if(!t||t.board!==e||t.status!==`pending`)continue;n===`approve`?t.status=`published`:(t.status=`closed`,t.closedReason=`rejected`,t.closedAt=i),t.updatedAt=i,a.push(t);let s=this.state.boards[e];this.notifyAccount(this.state.pinOwners[o],r,{...this.about(t),kind:n===`approve`?`approved`:`rejected`,board:e,boardName:s?.name})}return this.emit(a.map(e=>e.id)),a}removePins(e,t,n){this.requireManager(e,n);let r=this.now(),i=[];for(let a of t){let t=this.state.pins[a];t&&t.board===e&&t.status!==`closed`&&(t.status=`closed`,t.closedReason=`removed`,t.closedAt=r,t.updatedAt=r,delete t.highlighted,i.push(t),this.notifyAccount(this.state.pinOwners[a],n,{...this.about(t),kind:`removed`,board:e,boardName:this.state.boards[e]?.name}))}return this.emit(i.map(e=>e.id)),i}exportDataSet(){return this.sweep(),{pindl:1,exportedAt:this.now(),pins:Object.values(this.state.pins),boards:Object.values(this.state.boards),pinOwners:{...this.state.pinOwners},boardOwners:{...this.state.boardOwners},confirms:{...this.state.confirms},reports:{...this.state.reports},comments:{...this.state.comments},commentOwners:{...this.state.commentOwners},notifications:{...this.state.notifications}}}importDataSet(e){if(!e||e.pindl!==1||!Array.isArray(e.pins)||!Array.isArray(e.boards))throw new v(`invalid`,`Not a Pindl data set`);let t={...e,pins:e.pins.filter(e=>P(e).length===0)};this.state=$e(t),this.emit([],[],!0)}};function tt(e,t,n){let r=n-t,i=e=>e===void 0?void 0:e+r;return{...e,exportedAt:n,pins:e.pins.map(e=>{let t={...e,createdAt:e.createdAt+r,updatedAt:e.updatedAt+r,expiresAt:e.expiresAt+r};return e.starts!==void 0&&(t.starts=i(e.starts)),e.ends!==void 0&&(t.ends=i(e.ends)),e.closedAt!==void 0&&(t.closedAt=i(e.closedAt)),t}),boards:e.boards.map(e=>({...e,createdAt:e.createdAt+r})),...e.comments?{comments:Object.fromEntries(Object.entries(e.comments).map(([e,t])=>[e,t.map(e=>({...e,createdAt:e.createdAt+r}))]))}:{}}}var nt=400;function rt(e){let t=new TextEncoder().encode(e),n=``;for(let e of t)n+=String.fromCharCode(e);return btoa(n).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function it(e){let t=atob(e.replace(/-/g,`+`).replace(/_/g,`/`)),n=Uint8Array.from(t,e=>e.charCodeAt(0));return new TextDecoder().decode(n)}function at(e){let t=e.description&&e.description.length>nt?`${e.description.slice(0,399)}…`:e.description,n=[1,e.id,e.verb,e.title,t??``,e.tags,[e.position.lng,e.position.lat],e.radius,e.createdAt,e.expiresAt,+(e.kind===`business`),[e.author.name,e.author.mark??``],e.contact,e.board??``,e.price??null,e.starts??null,e.ends??null,e.confirmations,+!!e.alsoOnMap];return rt(JSON.stringify(n))}function ot(e){try{let t=JSON.parse(it(e));if(!Array.isArray(t)||t[0]!==1||!_(t[2]))return null;let n={id:String(t[1]),verb:t[2],title:String(t[3]),tags:Array.isArray(t[5])?t[5].map(String):[],position:{lng:Number(t[6][0]),lat:Number(t[6][1])},radius:Number(t[7]),createdAt:Number(t[8]),updatedAt:Number(t[8]),expiresAt:Number(t[9]),status:`published`,kind:t[10]?`business`:`individual`,author:{name:String(t[11][0]),...t[11][1]?{mark:t[11][1]}:{}},contact:t[12],confirmations:Number(t[17])||0};return t[4]&&(n.description=String(t[4])),t[13]&&(n.board=String(t[13])),t[13]&&t[18]&&(n.alsoOnMap=!0),typeof t[14]==`number`&&(n.price=t[14]),typeof t[15]==`number`&&(n.starts=t[15]),typeof t[16]==`number`&&(n.ends=t[16]),P(n).length?null:n}catch{return null}}var R=`selected-pin`,z=`pins-free`,st=`pindl-sign-hl`,ct=e=>`pindl-hl-${e}`,lt=`#ff8e2a`,B=[{min:0,max:11,free:1/0},{min:11,max:13,free:1e3},{min:13,max:15,free:400},{min:15,max:24,free:1}],V=e=>`pins-${e}`,H=16.5,ut={cluster:!0,clusterRadius:44,clusterMaxZoom:16,clusterMinPoints:3};function dt(e){return`pindl-${e}`}function ft(e){return[`all`,[`>`,[`get`,`starts`],0],[`<=`,[`get`,`starts`],e],[`>`,[`get`,`ends`],e]]}function pt(e,t){t!==void 0&&(e=[`all`,e,[`!`,ft(t)]]);let n=[`==`,[`get`,`hl`],0],r=B.map((t,r)=>({source:V(r),filter:Number.isFinite(t.free)?[`all`,e,n,[`<`,[`get`,`radius`],t.free]]:[`all`,e,n]}));return r.push({source:z,filter:[`all`,e,[`any`,[`>`,[`get`,`radius`],0],[`==`,[`get`,`hl`],1]]]}),r}function U(){let e=[`step`,[`zoom`],1e9];for(let t of B)t.min>0&&e.push(t.min,Number.isFinite(t.free)?t.free:1e9);return[`any`,[`==`,[`get`,`hl`],1],[`>=`,[`get`,`radius`],e]]}function W(e,t){let n=[`match`,[`get`,`verb`]];for(let t of ne)n.push(t.id,e(t));return n.push(t),n}function G(e){return[`case`,[`>`,[`length`,[`get`,`title`]],e],[`concat`,[`slice`,[`get`,`title`],0,e-1],`…`],[`get`,`title`]]}var K=[`!`,[`has`,`point_count`]],mt=`pindl-sign`,ht=e=>`pindl-sign-${e}`,gt={light:{surface:`#ffffff`,ink:`#17142e`,onInk:`#ffffff`},dark:{surface:`#1b1832`,ink:`#f4f2fb`,onInk:`#17142e`}},_t=[7,11,7,33],vt=[1.62,0];function yt(e={}){let t=e.theme===`dark`?`dark`:`light`,n=gt[t],r=e.fonts??{regular:[`Noto Sans Regular`],bold:[`Noto Sans Bold`]},i=W(e=>e.color,`#555555`),a=W(e=>e.text[t],n.ink),o=W(t=>e.verbLabels?.[t.id]??t.id[0].toUpperCase()+t.id.slice(1),``),s=(e,t=!0)=>[`format`,o,{"font-scale":.92,"text-font":[`literal`,r.bold],...t?{"text-color":a}:{}},` · `,{},e,{}],c=e=>e?[`step`,[`zoom`],G(26),H,s(G(40)),18,s([`get`,`title`])]:[`step`,[`zoom`],``,15,G(26),H,s(G(40)),18,s([`get`,`title`])],l=[`interpolate`,[`linear`],[`zoom`],10,.55,13,.62,16,.8],u=[],d=[],f=(e,t,n)=>({id:e,type:`symbol`,source:t,...n,layout:{"icon-image":[`case`,[`==`,[`get`,`hl`],1],[`concat`,`pindl-hl-`,[`get`,`verb`]],[`concat`,`pindl-`,[`get`,`verb`]]],"icon-size":l,"icon-allow-overlap":!0,"icon-ignore-placement":!1,"icon-padding":1,"symbol-sort-key":[`-`,[`get`,`score`]]}}),p=(e,t,i)=>[{id:`${e}-disc`,type:`circle`,source:t,...i,paint:{"circle-radius":9,"circle-color":n.ink,"circle-stroke-color":n.surface,"circle-stroke-width":2,"circle-translate":[11,-11]}},{id:`${e}-count`,type:`symbol`,source:t,...i,layout:{"text-field":[`to-string`,[`get`,`here`]],"text-font":r.bold,"text-size":11,"text-allow-overlap":!0,"text-ignore-placement":!0},paint:{"text-color":n.onInk,"text-translate":[11,-11]}}],m=[`>`,[`get`,`here`],1],h=(e,t,i,a=!1)=>({id:e,type:`symbol`,source:t,...i,layout:{"icon-image":[`case`,[`==`,[`get`,`hl`],1],st,mt],"icon-allow-overlap":!0,"icon-text-fit":`both`,"icon-text-fit-padding":_t,"text-field":c(a),"text-font":r.bold,"text-size":13,"text-max-width":100,"text-anchor":`left`,"text-offset":vt,"text-padding":4,"symbol-sort-key":[`-`,[`get`,`score`]]},paint:{"text-color":n.ink}});return B.forEach((e,t)=>{let a=V(t),o={minzoom:e.min,maxzoom:e.max};e.max>15&&(u.push(h(`pin-signs-${t}`,a,{minzoom:Math.max(e.min,15),maxzoom:e.max,filter:K})),d.push(`pin-signs-${t}`)),u.push({id:`pin-clusters-${t}`,type:`circle`,source:a,...o,filter:[`has`,`point_count`],paint:{"circle-color":n.ink,"circle-stroke-color":n.surface,"circle-stroke-width":3,"circle-radius":[`step`,[`get`,`point_count`],16,10,19,50,22,200,26]}}),u.push({id:`pin-cluster-counts-${t}`,type:`symbol`,source:a,...o,filter:[`has`,`point_count`],layout:{"text-field":[`concat`,`+`,[`to-string`,[`get`,`point_count`]]],"text-font":r.bold,"text-size":13,"text-allow-overlap":!0,"text-ignore-placement":!1,"text-padding":6},paint:{"text-color":n.onInk}}),d.push(`pin-clusters-${t}`),e.min<13&&(u.push({id:`pin-dots-${t}`,type:`circle`,source:a,minzoom:e.min,maxzoom:Math.min(e.max,13),filter:K,paint:{"circle-radius":[`interpolate`,[`linear`],[`zoom`],8,3.5,13,6.5],"circle-color":i,"circle-stroke-color":n.surface,"circle-stroke-width":2}}),d.push(`pin-dots-${t}`)),e.max>13&&(u.push(f(`pin-icons-${t}`,a,{minzoom:Math.max(e.min,13),maxzoom:e.max,filter:K})),d.push(`pin-icons-${t}`),u.push(...p(`pin-stack-${t}`,a,{minzoom:Math.max(e.min,13),maxzoom:e.max,filter:[`all`,K,m]})))}),u.push(h(`pin-free-signs`,z,{filter:U()},!0)),u.push(f(`pin-free`,z,{filter:U()})),u.push(...p(`pin-free-stack`,z,{filter:[`all`,U(),m]})),d.push(`pin-free-signs`,`pin-free`),u.push({id:`pin-selected-sign`,type:`symbol`,source:R,layout:{"icon-image":[`concat`,`pindl-sign-`,[`get`,`verb`]],"icon-text-fit":`both`,"icon-text-fit-padding":[9,13,9,38],"text-field":[`step`,[`zoom`],G(30),H,s(G(40),!1)],"text-font":r.bold,"text-size":14,"text-max-width":100,"text-anchor":`left`,"text-offset":[1.8,0],"text-allow-overlap":!0,"text-ignore-placement":!0,"icon-allow-overlap":!0,"icon-ignore-placement":!0},paint:{"text-color":te}}),u.push({id:`pin-selected-icon`,type:`symbol`,source:R,layout:{"icon-image":[`concat`,`pindl-`,[`get`,`verb`]],"icon-size":.92,"icon-allow-overlap":!0,"icon-ignore-placement":!0}}),{layers:u,hitLayers:d}}var bt=new URL(`../assets/seed.Cnd5rQbO.json`,import.meta.url).href,q=`pindl-prototype`,xt=`pindl:storage`,St=`mock-server-1`;function J(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)})}function Ct(e,t){return new Promise((n,r)=>{let i=indexedDB.open(e,1);i.onupgradeneeded=()=>{if(!t)return;let e=i.result;e.createObjectStore(`pins`,{keyPath:`id`}),e.createObjectStore(`boards`,{keyPath:`id`}),e.createObjectStore(`meta`)},i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error)})}function wt(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch{return null}}async function Tt(e){try{if(localStorage.getItem(xt)===St)return}catch{return}try{let t={},n=[],r=[],i=await indexedDB.databases?.()??[];if(i.some(e=>e.name===q)){let e=await Ct(q,!1);if(e.objectStoreNames.contains(`pins`)&&e.objectStoreNames.contains(`meta`)){let i=e.transaction([`pins`,`boards`,`meta`]);n=await J(i.objectStore(`pins`).getAll()),r=await J(i.objectStore(`boards`).getAll());let a=await J(i.objectStore(`meta`).getAllKeys()),o=await J(i.objectStore(`meta`).getAll());a.forEach((e,n)=>t[String(e)]=o[n])}e.close()}let a=wt(`pindl:session`);a?.id&&(t.readerId=a.id,t.account=a.name?.trim()?{id:a.id,name:a.name.trim()}:null);let o=wt(`pindl:demoAs`);if(o&&(t.actingAs=`demo:${o}`),n.length||r.length||Object.keys(t).length){let i=await Ct(e,!0),a=i.transaction([`pins`,`boards`,`meta`],`readwrite`);for(let e of n)a.objectStore(`pins`).put(e);for(let e of r)a.objectStore(`boards`).put(e);for(let[e,n]of Object.entries(t))a.objectStore(`meta`).put(n,e);await new Promise((e,t)=>{a.oncomplete=()=>e(),a.onerror=()=>t(a.error)}),i.close()}i.some(e=>e.name===q)&&indexedDB.deleteDatabase(q),localStorage.removeItem(`pindl:session`),localStorage.removeItem(`pindl:demoAs`),localStorage.setItem(xt,St)}catch(e){console.warn(`Pindl: could not move the records of an earlier build`,e)}}var Et=`pindl-mock-server`,Dt=40,Ot=`demo:`;function kt(e){return new Promise(t=>{try{let n=indexedDB.open(e,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(`pins`)||e.createObjectStore(`pins`,{keyPath:`id`}),e.objectStoreNames.contains(`boards`)||e.createObjectStore(`boards`,{keyPath:`id`}),e.objectStoreNames.contains(`meta`)||e.createObjectStore(`meta`)},n.onsuccess=()=>t(n.result),n.onerror=()=>t(null),n.onblocked=()=>t(null)}catch{t(null)}})}function Y(e){return new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=()=>n(e.error),e.onabort=()=>n(e.error)})}function At(e,t){return new Promise((n,r)=>{let i=e.transaction(t).objectStore(t).getAll();i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error)})}function X(e,t){return new Promise((n,r)=>{let i=e.transaction(`meta`).objectStore(`meta`).get(t);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error)})}function jt(){let e=new Date;return e.setHours(0,0,0,0),Math.floor(e.getTime()/1e3)}function Mt(e){let t=String(e??``).trim().slice(0,Dt);if(!t)throw new v(`invalid`,`nickname`);return t}var Nt=class{kind=`mock`;demo;db=null;engine;seedUrl;latency;seedIds=new Set;tombstones=new Set;replaced=!1;localComments={};localReports={};readerId=``;own=null;acting=null;listeners=new Set;writes=Promise.resolve();constructor(e){this.seedUrl=e.seedUrl,this.latency=Math.max(0,e.latency??0),this.demo={accounts:()=>this.answer(()=>this.demoAccounts()),actAs:e=>this.answer(()=>this.actAs(e)),actingAs:()=>this.acting,exportDataSet:()=>this.answer(()=>this.engine.exportDataSet()),importDataSet:e=>this.answer(()=>this.engine.importDataSet(e)),reset:()=>this.reset()}}async connect(){await Tt(Et),this.db=await kt(Et);let e,t=[],n=[],r={},i={},a={},o={},s={};if(this.db){let c=this.db;[t,n]=await Promise.all([At(c,`pins`),At(c,`boards`)]),e=await X(c,`privacyKey`),r=await X(c,`pinOwners`)??{},i=await X(c,`boardOwners`)??{},a=await X(c,`confirms`)??{},o=await X(c,`commentOwners`)??{},s=await X(c,`notifications`)??{},this.tombstones=new Set(await X(c,`tombstones`)??[]),this.replaced=await X(c,`replaced`)??!1,this.localComments=await X(c,`comments`)??{},this.localReports=await X(c,`reports`)??{},this.readerId=await X(c,`readerId`)??``,this.own=await X(c,`account`)??null,this.own&&!this.own.plan&&(this.own={...this.own,plan:`base`}),this.acting=await X(c,`actingAs`)??null}e||(e=Xe(),this.putMeta({privacyKey:e})),this.readerId||(this.readerId=this.own?.id??F(),this.putMeta({readerId:this.readerId}));let c=Qe();if(this.seedIds=new Set,!this.replaced){let e=await(await fetch(this.seedUrl)).json(),t=Math.floor(Date.now()/1e3),n=tt(e,e.base,jt());for(let e of n.pins)e.createdAt>t-300&&(e.createdAt=e.updatedAt=t-300-e.confirmations%7*600),this.seedIds.add(e.id);n.pins=n.pins.filter(e=>!this.tombstones.has(e.id)),c=$e(n)}for(let e of t)c.pins[e.id]=e;for(let e of n)e.contributions&&(c.boards[e.id]=e);Object.assign(c.pinOwners,r),Object.assign(c.boardOwners,i),Object.assign(c.confirms,a),Object.assign(c.commentOwners,o),Object.assign(c.notifications,s),Object.assign(c.comments,this.localComments),Object.assign(c.reports,this.localReports),this.acting&&!Object.values(c.boardOwners).includes(this.acting)&&(this.acting=null),this.engine=new et(c,{privacyKey:e,onChange:e=>this.persist(e)})}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){queueMicrotask(()=>this.listeners.forEach(e=>e()))}async answer(e){this.latency&&await new Promise(e=>setTimeout(e,this.latency));let t=e();return t===void 0?t:structuredClone(t)}putMeta(e){let t=this.db;if(!t)return;let n=structuredClone(e);this.writes=this.writes.then(()=>{let e=t.transaction(`meta`,`readwrite`);for(let[t,r]of Object.entries(n))e.objectStore(`meta`).put(r,t);return Y(e)}).catch(e=>console.warn(`Pindl: the mock server could not save`,e))}persist(e){let t=this.db,n=this.engine.state;if(t){let r=(e.all?Object.keys(n.pins):e.pins).map(e=>[e,n.pins[e]&&structuredClone(n.pins[e])]),i=(e.all?Object.keys(n.boards):e.boards).map(e=>[e,n.boards[e]&&structuredClone(n.boards[e])]);e.all&&(this.replaced=!0,this.tombstones.clear(),this.seedIds.clear());for(let[e,t]of r)!t&&this.seedIds.has(e)&&this.tombstones.add(e);if(e.all)this.localComments=structuredClone(n.comments),this.localReports=structuredClone(n.reports);else for(let[e,t]of r)t&&n.comments[e]?this.localComments[e]=structuredClone(n.comments[e]):delete this.localComments[e],t&&n.reports[e]?this.localReports[e]=structuredClone(n.reports[e]):delete this.localReports[e];let a={pinOwners:structuredClone(n.pinOwners),boardOwners:structuredClone(n.boardOwners),confirms:structuredClone(n.confirms),commentOwners:structuredClone(n.commentOwners),notifications:structuredClone(n.notifications),comments:structuredClone(this.localComments),reports:structuredClone(this.localReports),tombstones:[...this.tombstones],replaced:this.replaced},o=e.all;this.writes=this.writes.then(()=>{let e=t.transaction([`pins`,`boards`,`meta`],`readwrite`);o&&(e.objectStore(`pins`).clear(),e.objectStore(`boards`).clear());for(let[t,n]of r)n?e.objectStore(`pins`).put(n):e.objectStore(`pins`).delete(t);for(let[t,n]of i)n?e.objectStore(`boards`).put(n):e.objectStore(`boards`).delete(t);for(let[t,n]of Object.entries(a))e.objectStore(`meta`).put(n,t);return Y(e)}).catch(e=>console.warn(`Pindl: the mock server could not save`,e))}this.notify()}demoAccount(e){return{id:e,name:e.slice(5),plan:`premium`}}get session(){let e=this.current();return e?{id:e.id,name:e.name,plan:e.plan}:{id:this.readerId,name:``}}current(){return this.acting?this.demoAccount(this.acting):this.own}account(){return this.answer(()=>this.current())}signUp(e){return this.answer(()=>(this.own={id:this.readerId,name:Mt(e?.name),plan:`base`},this.acting=null,this.putMeta({account:this.own,actingAs:null}),this.notify(),this.own))}updateAccount(e){return this.answer(()=>{if(!this.own)throw new v(`forbidden`,`No account`);return e?.name!==void 0&&(this.own={...this.own,name:Mt(e.name)}),this.acting=null,this.putMeta({account:this.own,actingAs:null}),this.notify(),this.own})}startPremium(){return this.answer(()=>this.setPlan(`premium`))}endPremium(){return this.answer(()=>{let e=this.setPlan(`base`);return this.engine.clearHighlights(this.session),e})}setPlan(e){if(!this.own)throw new v(`forbidden`,`An account is needed`);return this.own={...this.own,plan:e},this.acting=null,this.putMeta({account:this.own,actingAs:null}),this.notify(),this.own}signOut(){return this.answer(()=>{this.own=null,this.acting=null,this.readerId=F(),this.putMeta({account:null,actingAs:null,readerId:this.readerId}),this.notify()})}loadPins(e={}){return this.answer(()=>this.engine.features(e))}getPin(e){return this.answer(()=>this.engine.getPin(e,this.session))}searchDescriptions(e,t){return this.answer(()=>this.engine.searchDescriptions(e,t))}listComments(e){return this.answer(()=>this.engine.listComments(e,this.session))}getBoard(e){return this.answer(()=>this.engine.getBoard(e,this.session))}getBoards(e){return this.answer(()=>this.engine.getBoards(e,this.session))}searchBoards(e){return this.answer(()=>this.engine.searchBoards(e,this.session))}boardsNearby(e){return this.answer(()=>this.engine.boardsNearby(e,this.session))}listBoardPins(e){return this.answer(()=>this.engine.boardPins(e,this.session))}previewPosition(e,t){return this.answer(()=>this.engine.previewPosition(e,t,this.session))}importSharedPin(e){return this.answer(()=>this.engine.importSharedPin(e,this.session))}writer(){let e=this.session;if(!e.name)throw new v(`forbidden`,`An account is needed`);return e}createPin(e){return this.answer(()=>this.engine.createPin(e,this.writer()))}updatePin(e,t){return this.answer(()=>this.engine.updatePin(e,t,this.writer()))}closePin(e,t){return this.answer(()=>this.engine.closePin(e,t,this.writer()))}deletePin(e){return this.answer(()=>this.engine.deletePin(e,this.writer()))}setHighlight(e,t){return this.answer(()=>this.engine.setHighlight(e,t,this.writer()))}renewPin(e){return this.answer(()=>this.engine.renewPin(e,this.writer()))}toggleConfirm(e){return this.answer(()=>this.engine.toggleConfirm(e,this.writer()))}addComment(e,t){return this.answer(()=>this.engine.addComment(e,t,this.writer()))}reportPin(e,t){return this.answer(()=>this.engine.reportPin(e,t,this.writer()))}listOwnPins(){return this.answer(()=>this.engine.ownPins(this.session))}listNotifications(){return this.answer(()=>this.engine.listNotifications(this.session))}markNotificationsRead(e){return this.answer(()=>this.engine.markNotificationsRead(this.session,e))}ownBoards(){return this.answer(()=>this.engine.ownBoards(this.session))}createBoard(e){return this.answer(()=>this.engine.createBoard(e,this.writer()))}updateBoard(e,t){return this.answer(()=>this.engine.updateBoard(e,t,this.writer()))}reviewPins(e,t,n){return this.answer(()=>this.engine.reviewPins(e,t,n,this.writer()))}removePins(e,t){return this.answer(()=>this.engine.removePins(e,t,this.writer()))}demoAccounts(){return[...new Set(Object.values(this.engine.state.boardOwners))].filter(e=>e.startsWith(Ot)).map(e=>this.demoAccount(e)).sort((e,t)=>e.name.localeCompare(t.name))}actAs(e){if(e!==null&&!this.demoAccounts().some(t=>t.id===e))throw new v(`not_found`,`No such demonstration account`);return this.acting=e,this.putMeta({actingAs:e}),this.notify(),this.current()}async reset(){await this.writes;let e=this.db;if(e){let t=e.transaction([`pins`,`boards`,`meta`],`readwrite`);t.objectStore(`pins`).clear(),t.objectStore(`boards`).clear();for(let e of[`pinOwners`,`boardOwners`,`confirms`,`comments`,`commentOwners`,`notifications`,`reports`,`tombstones`,`replaced`,`actingAs`])t.objectStore(`meta`).delete(e);await Y(t),e.close()}this.acting=null,await this.connect(),this.listeners.forEach(e=>e())}};function Pt(){return new Nt({seedUrl:bt,latency:0})}var Ft=`pindl:`;function Z(e,t){try{let n=localStorage.getItem(Ft+e);return n===null?t:JSON.parse(n)}catch{return t}}function Q(e,t){try{t==null?localStorage.removeItem(Ft+e):localStorage.setItem(Ft+e,JSON.stringify(t))}catch{}}var $={saved:()=>Z(`saved`,[]),saveSaved:e=>Q(`saved`,e),filters:()=>Z(`filters`,null),saveFilters:e=>Q(`filters`,e),lastArea:()=>Z(`area`,null),saveLastArea:e=>Q(`area`,e),homeZone:()=>Z(`home`,null),saveHomeZone:e=>Q(`home`,e),homeAsked:()=>Z(`homeAsked`,!1),saveHomeAsked:()=>Q(`homeAsked`,!0)},It={lng:7.6808,lat:45.0545,zoom:14.6},Lt=new class{server;#e=n(!1);get ready(){return e(this.#e)}set ready(e){t(this.#e,e,!0)}#t=n(!1);get failed(){return e(this.#t)}set failed(e){t(this.#t,e,!0)}#n=n(null);get account(){return e(this.#n)}set account(e){t(this.#n,e)}#r=n([]);get notifications(){return e(this.#r)}set notifications(e){t(this.#r,e)}#i=r(()=>this.notifications.filter(e=>!e.read).length);get unread(){return e(this.#i)}set unread(e){t(this.#i,e)}#a=n([]);get ownPins(){return e(this.#a)}set ownPins(e){t(this.#a,e)}#o=r(()=>ze(this.account?.plan));get rules(){return e(this.#o)}set rules(e){t(this.#o,e)}#s=r(()=>this.account?.plan===`premium`);get premium(){return e(this.#s)}set premium(e){t(this.#s,e)}#c=r(()=>this.ownPins.filter(e=>e.status!==`closed`).length);get activeCount(){return e(this.#c)}set activeCount(e){t(this.#c,e)}#l=r(()=>this.ownPins.filter(e=>e.status!==`closed`&&e.highlighted).length);get highlightedCount(){return e(this.#l)}set highlightedCount(e){t(this.#l,e)}#u=r(()=>!!this.account&&this.activeCount>=this.rules.activePins);get atLimit(){return e(this.#u)}set atLimit(e){t(this.#u,e)}#d=n([]);get demoAccounts(){return e(this.#d)}set demoAccounts(e){t(this.#d,e)}#f=n(null);get actingAs(){return e(this.#f)}set actingAs(e){t(this.#f,e,!0)}#p=n(i({...O}));get filters(){return e(this.#p)}set filters(e){t(this.#p,e,!0)}#m=n([]);get descriptionHits(){return e(this.#m)}set descriptionHits(e){t(this.#m,e)}#h=n(i(I()));get now(){return e(this.#h)}set now(e){t(this.#h,e,!0)}#g=n([]);get features(){return e(this.#g)}set features(e){t(this.#g,e)}#_=n(null);get currentBoard(){return e(this.#_)}set currentBoard(e){t(this.#_,e)}#v=n([]);get myBoards(){return e(this.#v)}set myBoards(e){t(this.#v,e)}#y=n({boards:[],total:0});get nearbyBoards(){return e(this.#y)}set nearbyBoards(e){t(this.#y,e)}#b=n({});get knownBoards(){return e(this.#b)}set knownBoards(e){t(this.#b,e)}#x=n(0);get revision(){return e(this.#x)}set revision(e){t(this.#x,e,!0)}#S=n(null);get panel(){return e(this.#S)}set panel(e){t(this.#S,e,!0)}#C=n(null);get selectedId(){return e(this.#C)}set selectedId(e){t(this.#C,e,!0)}#w=n(null);get selected(){return e(this.#w)}set selected(e){t(this.#w,e)}#T=n(!1);get selectedMissing(){return e(this.#T)}set selectedMissing(e){t(this.#T,e,!0)}#E=n(null);get camera(){return e(this.#E)}set camera(e){t(this.#E,e)}initialArea={...It};#D=n(null);get userLocation(){return e(this.#D)}set userLocation(e){t(this.#D,e)}#O=n(!0);get mapAvailable(){return e(this.#O)}set mapAvailable(e){t(this.#O,e,!0)}map=null;#k=n(i([]));get saved(){return e(this.#k)}set saved(e){t(this.#k,e,!0)}#A=n(null);get homeZone(){return e(this.#A)}set homeZone(e){t(this.#A,e,!0)}#j=n(null);get editing(){return e(this.#j)}set editing(e){t(this.#j,e)}#M=n(null);get composeBoard(){return e(this.#M)}set composeBoard(e){t(this.#M,e,!0)}#N=n(null);get draftPoint(){return e(this.#N)}set draftPoint(e){t(this.#N,e)}#P=n(null);get draftPreview(){return e(this.#P)}set draftPreview(e){t(this.#P,e)}#F=n(null);get manageBoard(){return e(this.#F)}set manageBoard(e){t(this.#F,e,!0)}#I=n(void 0);get boardForm(){return e(this.#I)}set boardForm(e){t(this.#I,e,!0)}boardFormFrom=`boards`;#L=n(`mine`);get myPinsTab(){return e(this.#L)}set myPinsTab(e){t(this.#L,e,!0)}#R=n(!1);get backToPins(){return e(this.#R)}set backToPins(e){t(this.#R,e,!0)}pinsFrom=null;listsFrom=null;#z=n(``);get listsQuery(){return e(this.#z)}set listsQuery(e){t(this.#z,e,!0)}#B=n(!1);get fromMenu(){return e(this.#B)}set fromMenu(e){t(this.#B,e,!0)}#V=n(null);get toast(){return e(this.#V)}set toast(e){t(this.#V,e,!0)}toastTimer;loadToken=0;nearbyToken=0;#H=r(()=>({now:this.now,descriptionHits:this.descriptionHits}));get filterContext(){return e(this.#H)}set filterContext(e){t(this.#H,e)}#U=r(()=>Ae(this.filters,this.filterContext));get filterExpression(){return e(this.#U)}set filterExpression(e){t(this.#U,e)}#W=r(()=>this.features.filter(e=>je(e.properties,this.filters,this.filterContext)));get filtered(){return e(this.#W)}set filtered(e){t(this.#W,e)}#G=r(()=>Oe(this.filters));get filtersActive(){return e(this.#G)}set filtersActive(e){t(this.#G,e)}#K=r(()=>{let e=this.camera?.bounds;if(!e)return this.filtered.length;let t=0;for(let n of this.filtered)w({lng:n.geometry.coordinates[0],lat:n.geometry.coordinates[1]},e)&&t++;return t});get visibleCount(){return e(this.#K)}set visibleCount(e){t(this.#K,e)}#q=r(()=>{let e=this.camera?.bounds,t=new Map;for(let n of this.filtered)if(!e||w({lng:n.geometry.coordinates[0],lat:n.geometry.coordinates[1]},e))for(let e of ue(n.properties.tags))t.set(e,(t.get(e)??0)+1);return[...t.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>e)});get nearbyTags(){return e(this.#q)}set nearbyTags(e){t(this.#q,e)}async start(){this.saved=$.saved(),this.homeZone=$.homeZone(),this.server=Pt();let e=this.readAddress(),t=$.filters();Pe(e)?this.filters=Ne(e):t&&!e.has(`p`)&&!e.has(`pin`)&&(this.filters={...O,...t}),e.get(`view`)===`list`&&(this.panel=`pins`);let n=e.get(`m`)?.split(`,`).map(Number),r=$.lastArea();n?.length===3&&n.every(Number.isFinite)?this.initialArea={lat:n[0],lng:n[1],zoom:n[2]}:r&&(this.initialArea=r);try{await this.server.connect(),await this.reload(),this.server.demo&&(this.demoAccounts=await this.server.demo.accounts())}catch(e){console.error(e),this.failed=!0;return}this.filters.board&&!this.currentBoard&&(this.filters.board=null,await this.reload()),this.server.subscribe(()=>void this.reload()),setInterval(()=>this.now=I(),3e4),window.addEventListener(`hashchange`,()=>this.applyAddress()),this.ready=!0;let i=e.get(`p`),a=e.get(`pin`);i?await this.openSharedPin(i):a?await this.select(a,!0):this.filters.board&&!e.has(`m`)&&this.fitToPins()}async reload(){let e=++this.loadToken,t=this.filters.board,[n,r,i,a,o,s]=await Promise.all([this.server.loadPins({board:t}),t?this.server.getBoard(t):null,this.server.account(),this.server.ownBoards(),this.server.listOwnPins(),this.server.listNotifications()]);if(e===this.loadToken&&(this.ownPins=o,this.notifications=s,this.features=n.features,this.currentBoard=r,this.myBoards=a,this.knownBoards={},this.remember(r?[r,...a]:a),this.account=i,this.actingAs=this.server.demo?.actingAs()??null,this.now=I(),this.revision++,this.selectedId)){let t=await this.server.getPin(this.selectedId);e===this.loadToken&&this.selectedId&&(this.selected=t,this.selectedMissing=!t)}}readAddress(){return new URLSearchParams(location.hash.replace(/^#/,``))}address(e={}){let t=Me(this.filters);if(this.panel===`pins`&&t.set(`view`,`list`),this.camera){let{center:e,zoom:n}=this.camera;t.set(`m`,`${e.lat.toFixed(5)},${e.lng.toFixed(5)},${n.toFixed(2)}`)}e.pin?t.set(`p`,at(e.pin)):this.selectedId&&t.set(`pin`,this.selectedId);let n=t.toString().replace(/%2C/g,`,`);return`${location.origin}${location.pathname}${n?`#${n}`:``}`}syncAddress(){let e=this.address();e!==location.href&&c(e,{shallow:!0,replace:!0,state:{}}).catch(()=>{})}async applyAddress(){let e=this.readAddress(),t=Ne(e),n=t.board!==this.filters.board;this.filters=t,e.get(`view`)===`list`?this.panel||=`pins`:this.panel===`pins`&&(this.panel=null),n&&await this.reload(),n&&t.board&&!e.has(`m`)&&!e.has(`pin`)&&this.fitToPins();let r=e.get(`m`)?.split(`,`).map(Number);r?.length===3&&r.every(Number.isFinite)&&this.map?.flyTo({lat:r[0],lng:r[1]},r[2]);let i=e.get(`p`),a=e.get(`pin`);i?await this.openSharedPin(i):a&&a!==this.selectedId&&await this.select(a,!0)}async openSharedPin(e){let t=ot(e);if(!t)return this.notify(p());try{let e=await this.server.importSharedPin(t);await this.select(e.id,!0)}catch{this.notify(p())}}toggleVerb(e){let t=this.filters.verbs;this.filters.verbs=t.includes(e)?t.filter(t=>t!==e):[...t,e]}setQuery(e){this.filters.q=e,this.descriptionHits.length&&(this.descriptionHits=[])}toggleTag(e){let t=this.filters.tags;this.filters.tags=t.includes(e)?t.filter(t=>t!==e):[...t,e]}remember(e){if(!e.length)return;let t={...this.knownBoards};for(let n of e)t[n.id]=n;this.knownBoards=t}async ensureBoards(e,t=!1){let n=a(()=>[...new Set(e.filter(e=>!!e&&(t||!this.knownBoards[e])))]);if(n.length)try{this.remember(await this.server.getBoards(n))}catch(e){console.warn(`Pindl: could not read lists`,e)}}async refreshNearby(){let e=this.camera?.bounds;if(!e)return;let t=++this.nearbyToken;try{let n=await this.server.boardsNearby(e);if(t!==this.nearbyToken)return;this.nearbyBoards=n,this.remember(n.boards)}catch(e){console.warn(`Pindl: could not read the lists around`,e)}}async searchBoards(e){let t=await this.server.searchBoards(e);return this.remember(t),t}openLists(e=null,t=``){this.listsFrom=e,this.listsQuery=t,this.deselect(),this.fromMenu=!1,this.panel=`lists`}async setBoard(e){e!==this.filters.board&&(this.filters.board=e,await this.reload())}async clearFilters(){let e=this.filters.board!==null;this.filters={...O},this.descriptionHits=[],e&&await this.reload()}async searchDescriptions(){let e=this.camera?.bounds;if(!e||!this.filters.q.trim())return 0;let t=await this.server.searchDescriptions(this.filters.q,e),n=this.filtered.length;return this.descriptionHits=t,Math.max(0,this.filtered.length-n)}async select(e,t=!1){this.panel===`pins`?this.backToPins=!0:this.selectedId||(this.backToPins=!1),this.selectedId=e,this.selectedMissing=!1,this.selected?.id!==e&&(this.selected=null),this.panel!==`manage`&&(this.panel=null);let n=await this.server.getPin(e);this.selectedId===e&&(this.selected=n,this.selectedMissing=!n,n&&t&&(n.status===`published`&&!this.features.some(t=>t.properties.id===e)&&await this.setBoard(n.board??null),this.map?.flyTo(n.position,Math.max(this.camera?.zoom??0,16))))}deselect(){this.backToPins=!1,this.selectedId=null,this.selected=null,this.selectedMissing=!1}open(e){e!==`manage`&&this.deselect(),this.fromMenu=this.panel===`menu`&&e!==null&&e!==`menu`,this.panel=e}backToMenu(){this.fromMenu=!1,this.panel=`menu`}openPins(e=null){this.pinsFrom=e,this.deselect(),this.fromMenu=!1,this.panel=`pins`}closePanel(){this.panel===`composer`&&this.endCompose(),this.panel=null}compose(e={}){this.deselect(),this.editing=e.edit??null,this.composeBoard=e.edit?e.edit.board??null:e.board??this.filters.board,this.draftPreview=null,this.draftPoint=e.edit?null:this.map?.center()??this.camera?.center??It,this.panel=`composer`}endCompose(){this.editing=null,this.draftPoint=null,this.draftPreview=null}async openList(e){this.deselect(),this.panel=null,this.boardForm=void 0,await this.setBoard(e),this.fitToPins()}pendingFit=!1;fitToPins(){if(!this.map){this.pendingFit=!0;return}if(this.pendingFit=!1,!this.features.length)return;let[e,t,n,r]=[180,90,-180,-90];for(let i of this.features){let[a,o]=i.geometry.coordinates;e=Math.min(e,a),t=Math.min(t,o),n=Math.max(n,a),r=Math.max(r,o)}this.map.fitBounds([e,t,n,r])}openManage(e){this.manageBoard=e,this.boardForm=void 0,this.panel=`manage`,this.setBoard(e)}newBoard(){this.boardFormFrom=`boards`,this.boardForm=null,this.panel=`boards`}editBoard(e){this.boardFormFrom=this.panel===`manage`?`manage`:`boards`,this.boardForm=e,this.panel=`boards`}async actAs(e){let t=this.server.demo;if(t)try{let n=await t.actAs(e);this.notify(l({name:n?.name||u()}))}catch(e){this.fail(e)}}isSaved(e){return this.saved.includes(e)}toggleSaved(e){this.saved=this.isSaved(e)?this.saved.filter(t=>t!==e):[e,...this.saved],$.saveSaved(this.saved)}async signUp(e){this.account=await this.server.signUp({name:e})}async openNotification(e){if(e.read||this.server.markNotificationsRead([e.id]).catch(()=>{}),e.kind===`pending`&&e.board)return this.openManage(e.board);await this.select(e.pin,!0)}async readAllNotifications(){try{await this.server.markNotificationsRead()}catch(e){this.fail(e)}}async startPremium(){try{return this.account=await this.server.startPremium(),this.notify(h()),!0}catch(e){return this.fail(e),!1}}async endPremium(){try{this.account=await this.server.endPremium(),this.notify(m())}catch(e){this.fail(e)}}async rename(e){try{this.account=await this.server.updateAccount({name:e})}catch(e){this.fail(e)}}setHomeZone(e){this.homeZone=e,$.saveHomeZone(e),$.saveHomeAsked()}distanceTo(e){return _e(this.userLocation??this.camera?.center??It,{lng:e.geometry.coordinates[0],lat:e.geometry.coordinates[1]})}notify(e){this.toast=e,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toast=null,3500)}fail(e){console.warn(e),this.notify(s(e))}},Rt={sparkles:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,navigation:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-navigation"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polygon points="3 11 22 2 13 21 11 13 3 11" />
</svg>
`,bell:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,"at-sign":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-at-sign"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
</svg>
`,star:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-star"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
</svg>
`,"settings-2":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-settings-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 17H5" />
  <path d="M19 7h-9" />
  <circle cx="17" cy="17" r="3" />
  <circle cx="7" cy="7" r="3" />
</svg>
`,sun:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,moon:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>
`,send:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-send"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
  <path d="m21.854 2.147-10.94 10.939" />
</svg>
`,tag:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-tag"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
  <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,"shopping-basket":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-shopping-basket"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 11-1 9" />
  <path d="m19 11-4-7" />
  <path d="M2 11h20" />
  <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
  <path d="M4.5 15.5h15" />
  <path d="m5 11 4-7" />
  <path d="m9 11 1 9" />
</svg>
`,gift:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-gift"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 7v14" />
  <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
  <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
  <rect x="3" y="7" width="18" height="4" rx="1" />
</svg>
`,search:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,"hand-heart":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-hand-heart"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
  <path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" />
  <path d="m2 15 6 6" />
  <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
</svg>
`,users:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-users"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
  <circle cx="9" cy="7" r="4" />
</svg>
`,"triangle-alert":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-triangle-alert"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
  <path d="M12 9v4" />
  <path d="M12 17h.01" />
</svg>
`,megaphone:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-megaphone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
  <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
  <path d="M8 6v8" />
</svg>
`,"message-circle":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-message-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
</svg>
`,"locate-fixed":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-locate-fixed"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="2" x2="5" y1="12" y2="12" />
  <line x1="19" x2="22" y1="12" y2="12" />
  <line x1="12" x2="12" y1="2" y2="5" />
  <line x1="12" x2="12" y1="19" y2="22" />
  <circle cx="12" cy="12" r="7" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,list:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-list"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 5h.01" />
  <path d="M3 12h.01" />
  <path d="M3 19h.01" />
  <path d="M8 5h13" />
  <path d="M8 12h13" />
  <path d="M8 19h13" />
</svg>
`,map:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-map"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
  <path d="M15 5.764v15" />
  <path d="M9 3.236v15" />
</svg>
`,plus:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,x:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,menu:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-menu"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 5h16" />
  <path d="M4 12h16" />
  <path d="M4 19h16" />
</svg>
`,bookmark:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-bookmark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
</svg>
`,"share-2":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-share-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="18" cy="5" r="3" />
  <circle cx="6" cy="12" r="3" />
  <circle cx="18" cy="19" r="3" />
  <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
  <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
</svg>
`,check:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,"thumbs-up":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-thumbs-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
  <path d="M7 10v12" />
</svg>
`,pencil:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,clock:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-clock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 6v6l4 2" />
</svg>
`,house:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,store:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-store"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
  <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
</svg>
`,landmark:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-landmark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 18v-7" />
  <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
  <path d="M14 18v-7" />
  <path d="M18 18v-7" />
  <path d="M3 22h18" />
  <path d="M6 18v-7" />
</svg>
`,table:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-table"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v18" />
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 9h18" />
  <path d="M3 15h18" />
</svg>
`,download:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,upload:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v12" />
  <path d="m17 8-5-5-5 5" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
</svg>
`,"sliders-horizontal":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-sliders-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 5H3" />
  <path d="M12 19H3" />
  <path d="M14 3v4" />
  <path d="M16 17v4" />
  <path d="M21 12h-9" />
  <path d="M21 19h-5" />
  <path d="M21 5h-7" />
  <path d="M8 10v4" />
  <path d="M8 12H3" />
</svg>
`,"chevron-left":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,"chevron-right":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,"chevron-down":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,"arrow-up-down":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-arrow-up-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 16-4 4-4-4" />
  <path d="M17 20V4" />
  <path d="m3 8 4-4 4 4" />
  <path d="M7 4v16" />
</svg>
`,"map-pin":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-map-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
  <circle cx="12" cy="10" r="3" />
</svg>
`,shield:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-shield"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
</svg>
`,"trash-2":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,"refresh-cw":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-refresh-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />
</svg>
`,user:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-user"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
  <circle cx="12" cy="7" r="4" />
</svg>
`,"clipboard-list":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-clipboard-list"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  <path d="M12 11h4" />
  <path d="M12 16h4" />
  <path d="M8 11h.01" />
  <path d="M8 16h.01" />
</svg>
`,flag:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-flag"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
</svg>
`,calendar:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-calendar"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
</svg>
`,"circle-check":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-circle-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m16 9-5.5 5.5L8 12" />
</svg>
`,info:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-info"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
`,"building-2":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-building-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 12h4" />
  <path d="M10 8h4" />
  <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
  <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
  <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
</svg>
`,"rotate-ccw":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-rotate-ccw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>
`,"message-square":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-message-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
</svg>
`,"arrow-left":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-arrow-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>
`,"eye-off":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-eye-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>
`,"image-plus":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-image-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 5h6" />
  <path d="M19 2v6" />
  <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  <circle cx="9" cy="9" r="2" />
</svg>
`,minus:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>
`,"external-link":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-external-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
</svg>
`,"arrow-up":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-arrow-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m5 12 7-7 7 7" />
  <path d="M12 19V5" />
</svg>
`,"arrow-down":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-arrow-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v14" />
  <path d="m19 12-7 7-7-7" />
</svg>
`,layers:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-layers"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
</svg>
`,"user-round":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-user-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="8" r="5" />
  <path d="M20 21a8 8 0 0 0-16 0" />
</svg>
`,database:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-database"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <ellipse cx="12" cy="5" rx="9" ry="3" />
  <path d="M3 5V19A9 3 0 0 0 21 19V5" />
  <path d="M3 12A9 3 0 0 0 21 12" />
</svg>
`,images:`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-images"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
  <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
  <circle cx="13" cy="7" r="1" fill="currentColor" />
  <rect x="8" y="2" width="14" height="14" rx="2" />
</svg>
`,"maximize-2":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-maximize-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="m21 3-7 7" />
  <path d="m3 21 7-7" />
  <path d="M9 21H3v-6" />
</svg>
`,"minimize-2":`<!-- @license lucide-static v1.72.0 - ISC -->
<svg
  class="lucide lucide-minimize-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m14 10 7-7" />
  <path d="M20 10h-6V4" />
  <path d="m3 21 7-7" />
  <path d="M4 14h6v6" />
</svg>
`},zt=`pindl:theme`,Bt={light:`#f5f3ef`,dark:`#100e1e`};function Vt(){try{let e=JSON.parse(localStorage.getItem(zt)??`null`);return e===`light`||e===`dark`?e:null}catch{return null}}var Ht=new class{#e=n(`light`);get current(){return e(this.#e)}set current(e){t(this.#e,e,!0)}started=!1;apply(e){this.current=e,document.documentElement.dataset.theme=e,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,Bt[e])}start(){if(this.started)return;this.started=!0;let e=window.matchMedia(`(prefers-color-scheme: dark)`);this.apply(Vt()??(e.matches?`dark`:`light`));let t=e=>{Vt()||this.apply(e.matches?`dark`:`light`)};e.addEventListener?e.addEventListener(`change`,t):e.addListener(t)}toggle(){let e=this.current===`dark`?`light`:`dark`;try{localStorage.setItem(zt,JSON.stringify(e))}catch{}this.apply(e)}};function Ut(){return document.documentElement.classList.contains(`ios-bleed`)}function Wt(e){return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(e))||0}function Gt(){return Ut()?{top:Wt(`--bleed-top`),bottom:Wt(`--bleed-bottom`)}:{top:0,bottom:0}}function Kt(){let e=document.activeElement;return!!e&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`||e.isContentEditable)}function qt(){return(window.visualViewport?.scale??1)>1.01}function Jt(e,t){for(let n=e instanceof Element?e:null;n&&n!==document.body;n=n.parentElement){if(n.matches(`input[type="range"]`))return!0;let e=getComputedStyle(n),r=t===`y`?e.overflowY:e.overflowX;if((r===`auto`||r===`scroll`)&&(t===`y`?n.scrollHeight>n.clientHeight+1:n.scrollWidth>n.clientWidth+1))return!0}return!1}function Yt(){let e=null,t=null,n=n=>{let r=n.touches[0];e=n.touches.length===1&&r?{x:r.clientX,y:r.clientY}:null,t=null},r=n=>{if(!(!e||n.touches.length>1||!n.cancelable||Kt()||qt())){if(t===null){let r=n.touches[0],i=Math.abs(r.clientY-e.y)>=Math.abs(r.clientX-e.x)?`y`:`x`;t=Jt(n.target,i)}t||n.preventDefault()}};return document.addEventListener(`touchstart`,n,{passive:!0}),document.addEventListener(`touchmove`,r,{passive:!1}),()=>{document.removeEventListener(`touchstart`,n),document.removeEventListener(`touchmove`,r)}}function Xt(){if(!Ut())return()=>{};let e=0,t=()=>{e=0;let t=Wt(`--runway`);Kt()||qt()||(Math.abs(window.scrollY-t)>.5||window.scrollX!==0)&&window.scrollTo({left:0,top:t,behavior:`instant`})},n=()=>{e||=requestAnimationFrame(t)};t(),window.addEventListener(`scroll`,n,{passive:!0}),window.addEventListener(`resize`,n),document.addEventListener(`focusout`,n);let r=Yt();return()=>{r(),cancelAnimationFrame(e),window.removeEventListener(`scroll`,n),window.removeEventListener(`resize`,n),document.removeEventListener(`focusout`,n)}}export{be as A,te as B,Fe as C,xe as D,j as E,y as F,f as H,b as I,re as L,se as M,he as N,Ee as O,x as P,g as R,Re as S,Le as T,d as U,p as V,u as W,dt as _,Lt as a,pt as b,ut as c,st as d,gt as f,ct as g,V as h,Rt as i,ie as j,De as k,z as l,mt as m,Xt as n,$ as o,R as p,Ht as r,B as s,Gt as t,lt as u,yt as v,Ie as w,M as x,ht as y,ne as z};