import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync,existsSync} from 'node:fs'
import {projects} from './projects.mjs'

test('eight unique project identifiers with reviewable source links',()=>{
  assert.equal(new Set(projects.map(p=>p.slug)).size,8)
  for(const p of projects){
    assert.match(p.slug,/^[a-z-]+$/)
    for(const k of ['title','source','test','story','scope','action','alt','technical','outcome'])assert.ok(p[k])
    assert.ok(existsSync('site/images/'+p.slug+'.jpg'))
  }
})

for(const [file,total] of [['index.html',8],['operations/index.html',3]]){
  test(file+' includes exactly one case per project in order',()=>{
    const html=readFileSync('site/'+file,'utf8')
    assert.deepEqual([...html.matchAll(/<article id="([^"]+)"/g)].map(match=>match[1]),projects.slice(0,total).map(p=>p.slug))
    for(const p of projects.slice(0,total)){
      assert.ok(html.includes('/showcase/'+p.slug+'/'))
      assert.ok(html.includes('/'+p.slug+'/blob/main/'+p.source))
      assert.ok(html.includes('/'+p.slug+'/blob/main/'+p.test))
    }
    for(const match of html.matchAll(/(?:src|href)="\/work\/([^"#]+)"/g))assert.ok(existsSync('site/'+match[1]),match[1])
  })
}

test('video and caption fallback available',()=>{
  assert.ok(readFileSync('site/locallens.mp4').length>50000)
  const text=readFileSync('site/locallens.vtt','utf8')
  assert.ok(text.startsWith('WEBVTT'))
  assert.equal(text.match(/-->/g).length,11)
  assert.ok(text.includes('00:00:48.000'))
})
