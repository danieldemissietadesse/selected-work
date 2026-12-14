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
    const links={
      '#work/galileo-project':['galileo-audio-lab','Explore the audio research'],
      '#research/kan-acoustic-foundation-models':['galileo-audio-lab','Compare the acoustic models'],
      '#work/hilm-holdings':['hilm-studio','Try the idea bank'],
      '#research/asymmetric-ontology-loop':['asymmetric-lab','Replay a simulated trade'],
      '#research/locallens-living-white-paper':['locallens-orders','Explore the business network']
    }
    const related=links[location.hash]
    const prior=main.querySelector('[data-case-link]')
    if(prior&&prior.dataset.caseLink!==location.hash)prior.remove()
    if(related && heading && heading.textContent!=='Work' && !main.querySelector('[data-case-link]')){
      const a=document.createElement('a')
      a.href='/showcase/'+related[0]+'/'
      a.textContent=related[1]+' →'
      a.dataset.caseLink=location.hash
      ;(heading.closest('header')||heading).after(a)
    }
    const existing=main.querySelector('[data-selected-projects]')
    if (heading?.textContent!=='Work'){existing?.remove();return}
    if (existing || main.querySelector('a[href="/work/"]')) return
    const block=document.createElement('section')
    block.setAttribute('data-selected-projects','')
    block.setAttribute('aria-label','Selected projects')
    block.innerHTML='<div><a href="/work/">Selected work →</a><a href="/work/operations/">Short tour ↗</a></div><a href="/work/#corello-custom-demo">Corello.ai Custom Demo <span>Preparing the next shift</span></a><a href="/work/#locallens-orders">LocalLens <span>Coordinating local businesses</span></a><a href="/work/#hilm-studio">Helm <span>Exploring the value of ideas</span></a><h2>Experience</h2>'
    heading.closest('header')?.after(block)
  }
  window.addEventListener('hashchange',refresh)
  const begin=()=>{
    new MutationObserver(refresh).observe(document.body,{childList:true,subtree:true})
    refresh()
  }
  if(document.readyState==='complete')setTimeout(begin,250)
  else window.addEventListener('load',()=>setTimeout(begin,250),{once:true})
})()
