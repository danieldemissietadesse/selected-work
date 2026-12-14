import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {projects} from './projects.mjs'
const base=process.env.PORTFOLIO_ORIGIN || 'https://danieldemissie.com'
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL || undefined, args:['--mute-audio']})
const failures=[]
const checks={
  'locallens-orders': async ({click,see})=>{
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
  'inspection-desk':async ({p,see})=>{
    await see('Release is on hold')
    await p.locator('.source-chip').first().click()
    await p.locator('#inspect-content').getByText('inspection-1842.csv').waitFor()
    await p.keyboard.press('Escape')
    for(const [id,message] of Object.entries({pending:'still needs',cleared:'is approved',conflict:'Records conflict. Keep',unknown:'Evidence is incomplete'})){
      await p.selectOption('#snapshot',id)
      await p.locator('#messages').getByText(message).first().waitFor()
    }
    await p.fill('#chat-input','How much would 36 units cost at the last rate?')
    await p.click('#send')
    await see('$5,328')
  },
  'betoch-approvals':async ({click,see})=>{
    await click('Try as the other owner')
    await see('Access denied · 403')
    await click('Approve repair')
    await see('DECIDE / AR-041 / v2')
  },
  'galileo-audio-lab':async ({p})=>{
    await p.waitForSelector('#play:enabled')
    await p.selectOption('#speaker','jackson')
    await p.click('[data-level="10"]')
    await p.waitForSelector('#play:enabled')
    await p.click('#play')
    await p.waitForFunction(()=>document.querySelector('#verdict').textContent.length>8 && !/loading|unavailable|error/i.test(document.querySelector('#verdict').textContent))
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
  p.setDefaultTimeout(11000)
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
      assert.equal(await p.locator('article').count(),8)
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
