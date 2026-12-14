// Bridge for the static homepage while its older application bundle is still deployed.
(() => {
  function refresh() {
    const main=document.querySelector('main')
    if (!main) return
    const home=main.querySelector('[data-testid="portfolio-home"] a[href="#work"]')
    if (home && !home.parentElement.querySelector('a[href="/work/"]')) {
      const selected=home.cloneNode(true)
      selected.setAttribute('href','/work/')
      selected.firstChild.textContent='Selected work '
      const resume=home.parentElement.querySelector('a[href="#documents/resume"]')
      if(resume) home.className=resume.className
      home.firstChild.textContent='Experience '
      home.parentElement.style.flexWrap='wrap'
      home.before(selected)
    }
    const heading=main.querySelector('h1')
    const existing=main.querySelector('[data-selected-projects]')
    if (heading?.textContent!=='Work'){existing?.remove();return}
    if (existing || main.querySelector('a[href="/work/"]')) return
    const block=document.createElement('section')
    block.setAttribute('data-selected-projects','')
    block.setAttribute('aria-label','Selected projects')
    block.innerHTML='<div><a href="/work/">Selected work →</a><a href="/work/operations/">Short tour ↗</a></div><a href="/work/#locallens-orders">LocalLens <span>Resolving a short delivery</span></a><a href="/work/#hilm-studio">Hilm <span>Voting on a shared idea</span></a><a href="/work/#inspection-desk">Inspection Desk <span>Checking a manufacturing order</span></a><h2>Experience</h2>'
    heading.closest('header')?.after(block)
  }
  const begin=()=>{
    new MutationObserver(refresh).observe(document.body,{childList:true,subtree:true})
    refresh()
  }
  if(document.readyState==='complete')setTimeout(begin,250)
  else window.addEventListener('load',()=>setTimeout(begin,250),{once:true})
})()
