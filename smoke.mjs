import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {projects} from './projects.mjs'
const base=process.env.PORTFOLIO_ORIGIN || 'https://danieldemissie.com'
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL || undefined, args:['--mute-audio']})
const failures=[]
const checks={
  'locallens-orders': async ({p,click,see})=>{
    await click('Approve as Willow Hall')
    await p.reload()
    await see('1/3 approved')
    await click('Veto as Field Café')
    await see('Vetoed')
    await p.getByLabel('Coffee ready').selectOption('late')
    await click('Revise terms')
    await click('Propose direct delivery →')
    for(const name of ['Willow Hall','Orchard Bakery','Field Café'])await click('Approve as '+name)
    await see('Agreed · 3/3 approved')
    await click('Request $10 credit')
    await click('Try approval as Field Café')
    await see('Approval blocked')
    await click('Review as Orchard Bakery')
    await click('Approve $10 credit')
    await click('Replay final confirmations')
    await see('Order closed')
    await see('-$30')
  },
  'hilm-studio': async ({p})=>{
    await p.click('#give')
    assert.equal(await p.innerText('#personal-total'),'1')
    await p.click('#take')
    for (const level of ['letter','word','phrase','idea']) await p.click('#level-'+level)
    await p.click('#vote0')
    assert.equal(await p.innerText('#total'),'85')
    await p.click('#vote2')
    assert.equal(await p.innerText('#total'),'85')
    await p.click('#new')
    await p.fill('#input','Should we share our garden tools?')
    await p.click('[type=submit]')
    assert.ok(await p.isDisabled('#vote1'))
    await p.selectOption('#person','Owen')
    await p.click('#vote1')
    assert.equal(await p.innerText('#total'),'1')
  },
  'corello-custom-demo':async ({p,see})=>{
    await p.waitForSelector('#brief-role')
    assert.equal(await p.inputValue('#brief-role'),'quality')
    await p.selectOption('#brief-role','estimator')
    await p.fill('#brief-qty','48')
    await see('$7,104')
    await p.click('#api-panel summary')
    assert.match(await p.innerText('#brief-request'),/POST .*compare/)
    await p.goto(new URL('?scenario=inspection',p.url()).href)
    await see('Release is on hold')
    await p.selectOption('#snapshot','cleared')
    await see('is approved')
  },
  'betoch-approvals':async ({click,see})=>{
    await see('Plumbing')
    await click('Lobby door')
    await see('Security')
    await click('Review matching quote ↓')
    await see('Br 2,300')
    await click('Try as the other owner')
    await see('Access denied')
    await click('Approve repair')
    await see('AR-042 · approved')
  },
  'galileo-audio-lab':async ({p})=>{
    await p.waitForSelector('#play:enabled')
    assert.match(await p.innerText('#first'),/Railroad/)
    await p.click('[data-level="10"]')
    assert.match(await p.innerText('#first'),/Aircraft/)
    await p.click('#play')
    await p.waitForFunction(()=>document.querySelector('audio').currentTime>0)
    await p.click('#play')
    for (const clip of ['helicopter','flyby','thunder','jet']){
      await p.selectOption('#clip',clip)
      for (const pair of ['convkan,transformer','cnn,lstm','spline,mlp']){
        await p.selectOption('#pair',pair)
        assert.equal(await p.locator('.ranking .bar').count(),6)
      }
    }
    await p.selectOption('#className','10')
    assert.match(await p.innerText('#histNote'),/159.*35.*6/)
    assert.match(await p.innerText('#distance'),/7.30/)
    await p.locator('#bias').press('ArrowRight')
    assert.match(await p.innerText('#distance'),/14.55/)
    assert.equal(await p.locator('#scores tr').count(),6)
    await p.goto(new URL('./digits/',p.url()).href)
    await p.waitForSelector('#play:enabled')
    await p.selectOption('#speaker','jackson')
    await p.click('[data-level="10"]')
    await p.waitForSelector('#play:enabled')
  },
  'updraft-cnn':async ({p})=>{
    await p.waitForSelector('#race:enabled')
    await p.click('#race')
    await p.keyboard.press('Escape')
    assert.match(await p.innerText('#race'),/Resume/)
    await p.click('#new')
    await p.click('#trainOpen')
    await p.click('#toggleTraining')
    await p.waitForSelector('#useLocal:enabled')
    await p.click('#toggleTraining')
    await p.click('#useLocal')
    assert.match(await p.innerText('#pilotTag'),/Local/)
    await p.click('#restore')
  },
  'vervet-regtest':async ({p})=>{
    await p.waitForFunction(()=>document.querySelector('#height').textContent==='0')
    for(let i=1;i<=7;i++){
      await p.click('#next')
      assert.equal(await p.innerText('#online'),[4,5].includes(i)?'2 / 3':'3 / 3')
    }
    assert.equal(await p.innerText('#height'),'20')
  },
  'asymmetric-lab':async ({p})=>{
    await p.locator('#status').getByText(/13-point/).or(p.locator('#status').filter({hasText:'13-point'})).first().waitFor()
    await p.click('#timeline button:nth-child(3)')
    await p.click('#logBtn')
    await p.selectOption('#filter','stale')
    assert.equal(await p.locator('#rows tr').count(),1)
    await p.click('#timeline button:last-child')
    assert.match(await p.innerText('#status'),/align/)
  },
  'campus-exchange':async ({click,see,p})=>{
    await click('Open Angle desk lamp')
    await click('Message seller')
    await click('Can we meet today?')
    await click('Send message')
    await see('Message sent.')
    await click('Switch to Eli')
    await click(/Inbox.*1/)
    await click(/Angle desk lamp.*Nora Chen/)
    await p.getByLabel('Message',{exact:true}).fill('See you at noon.')
    await click('Send message')
    await click('Switch to Nora')
    await click(/Inbox.*1/)
    await click(/Angle desk lamp.*Eli Ortiz/)
    await see('See you at noon.')
  }
}
async function exercise(width, item){
  const p=await browser.newPage({viewport:{width,height:width<600?840:980}})
  p.setDefaultTimeout(22000)
  const slug=item?.slug || 'tour'
  const click=name=>p.getByRole('button',{name,exact:typeof name==='string'}).click()
  const see=text=>p.getByText(text).first().waitFor({state:'visible'})
  p.on('pageerror',e=>failures.push([slug,width,e.message]))
  p.on('response',r=>{if(r.status()>=400)failures.push([slug,width,r.status(),r.url()])})
  try{
    if(!item){
      await p.goto(base+'/work/operations/')
      await p.click('[data-watch]')
      await p.waitForFunction(()=>document.querySelector('video').currentTime>0)
      await p.evaluate(()=>{document.querySelector('video').currentTime=47})
      await p.waitForFunction(()=>document.querySelector('video').currentTime>46 && !document.querySelector('video').seeking)
      await p.keyboard.press('Escape')
      await p.waitForFunction(()=>!document.querySelector('dialog').open && document.querySelector('video').paused)
      await p.getByRole('link',{name:'All projects'}).click()
      await p.waitForURL('**/work/')
      assert.equal(await p.locator('article').count(),9)
      for(const d of await p.locator('summary').all())await d.click()
      await p.evaluate(()=>Promise.all(Array.from(document.images,i=>{i.loading='eager';return i.decode()})))
    }else{
      await p.goto(base+'/work/')
      await p.locator('#'+slug+' .primary').click()
      await p.waitForURL('**/showcase/'+slug+'/**')
      await checks[slug]({p,click,see})
    }
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow')
    console.log('PASS',width,slug)
  }catch(e){
    failures.push([slug,width,e.message.slice(0,430)])
  }finally{await p.close()}
}
try{
  for(const width of [1440,390]){
    const cases=[null,...projects]
    while(cases.length)await Promise.all(cases.splice(0,3).map(item=>exercise(width,item)))
  }
}finally{await browser.close()}
if(failures.length){console.error(failures);process.exitCode=1}
