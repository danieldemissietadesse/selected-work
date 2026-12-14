import {projects} from './projects.mjs'
import {writeFileSync,mkdirSync} from 'node:fs'
const github='https://github.com/danieldemissietadesse'
const arrow='<span aria-hidden="true">↗</span>'
const stamp=n=>String(n+1).padStart(2,'0')
function card(p,i){
 const src=github+'/'+p.slug
 const demo='/showcase/'+p.slug+'/'+(p.query||'')
 const img='/work/images/'+p.slug+'.jpg'
 const links='<a href="'+src+'">Repository '+arrow+'</a><a href="'+src+'/blob/main/'+p.source+'">Implementation '+arrow+'</a><a href="'+src+(p.test.endsWith('/')?'/tree':'/blob')+'/main/'+p.test+'">Tests '+arrow+'</a>'
 const watch=p.slug==='locallens-orders'?'<a class="watch" href="/work/locallens.mp4" data-watch><svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="M4 2v16l14-8z"/></svg>Watch 48 seconds</a>':''
 return `<article id="${p.slug}" aria-labelledby="headline-${i}">
   <div class="copy">
    <div class="tag"><span>${stamp(i)}</span> ${p.name}</div>
    <h2 id="headline-${i}">${p.title}</h2>
    <p class="story">${p.story}</p>
    <div class="actions"><a class="primary" href="${demo}">${p.action} ${arrow}</a>${watch}</div>
   </div>
   <figure><a class="preview" href="${demo}" aria-label="Open ${p.name}"><img src="${img}" alt="${p.alt}" width="1440" height="960" ${i?'loading="lazy"':'fetchpriority="high"'}></a>
   <figcaption><span>${p.label}</span><a href="${src}">Source code ${arrow}</a></figcaption></figure>
   <details><summary>How it works <span aria-hidden="true">+</span></summary>
    <div class="explain"><section><h3>Try it</h3><p>${p.hint}</p><h3>What happens</h3><p>${p.outcome}</p></section>
    <section><h3>What I built</h3><p>${p.technical}</p><p class="muted">${p.scope}</p></section></div>
    <div class="deep"><span>${p.stack}</span><nav aria-label="${p.name} technical links">${links}${p.more?'<a href="'+p.more[1]+'">'+p.more[0]+' '+arrow+'</a>':''}</nav></div>
   </details>
 </article>`
}
for(const short of [false,true]){
 const rows=short?projects.slice(0,3):projects
 const title=short?'Three working examples':'Selected work'
 const summary=short?'Start with a shift change at a machine shop. Then try a deal between three businesses and an experiment about the value of ideas.':'I build software for businesses and study how machines learn. Here are nine projects you can try, with the code and tests behind each one.'
 const route='/work/'+(short?'operations/':'')
 const doc=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Daniel Demissie</title><meta name="description" content="${summary}">
<link rel="canonical" href="https://danieldemissie.com${route}">
<meta property="og:title" content="${title} · Daniel Demissie"><meta property="og:description" content="${summary}"><meta property="og:image" content="https://danieldemissie.com/work/images/corello-custom-demo.jpg">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='8' fill='%23151515'/%3E%3Ctext x='4' y='27' font-family='monospace' fill='white' font-size='25'%3EDD%3C/text%3E%3C/svg%3E">
<link rel="preload" href="/work/font/DepartureMono-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/work/work.css"><script defer src="/work/viewer.js"></script>
</head><body>
<header><a class="brand" href="/">Daniel Demissie</a><nav aria-label="Main"><a href="${short?'/work/':'/work/operations/'}">${short?'All projects':'Short tour'}</a><a href="/#work">Experience</a><a href="${github}">GitHub ${arrow}</a></nav></header>
<main><section class="headline"><h1>${title}.</h1><p>${summary}</p></section>
<nav class="index" aria-label="Jump to project">${rows.map((p,i)=>'<a href="#'+p.slug+'"><span>'+stamp(i)+'</span> '+p.name+'</a>').join('')}</nav>
${rows.map(card).join('')}
<section class="end"><h2>${short?'Keep exploring.':'More about me.'}</h2><div class="actions"><a class="primary" href="${short?'/work/':'/#work'}">${short?'See all nine projects':'Work history'} →</a><a href="/#documents/resume">Résumé ${arrow}</a><a href="${github}">GitHub ${arrow}</a></div></section></main>
<footer><p>I used AI coding tools to help build, test and document these public examples. Each project describes its source material, the parts I rebuilt and the limits of the demo.</p><a href="/">Daniel Demissie ↗</a></footer>
<dialog id="viewer" aria-labelledby="film-title"><div class="dialogbar"><span id="film-title">LocalLens &nbsp; / &nbsp; Delivery review</span><button id="close" aria-label="Close video">Close ×</button></div>
<video controls playsinline preload="none" poster="/work/images/locallens-orders.jpg"><source src="/work/locallens.mp4" type="video/mp4"><track kind="captions" srclang="en" label="English" src="/work/locallens.vtt"></video>
<a href="/showcase/locallens-orders/#desk">Review the delivery yourself →</a></dialog>
</body></html>`
 mkdirSync('site'+(short?'/operations':''),{recursive:true})
 writeFileSync('site'+(short?'/operations':'')+'/index.html',doc+'\n')
}
