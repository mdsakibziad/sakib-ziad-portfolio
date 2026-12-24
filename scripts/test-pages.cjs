// Run from the repository after next build.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const ts = require('typescript')
const { parse } = require('next/dist/compiled/node-html-parser')
const { NextRequest } = require('next/server')
const read = p => fs.readFileSync(p,'utf8')
function load(name, mock={}) {
  const exports={}
  const js=ts.transpileModule(read(name+'.ts'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText
  new Function('exports','require','process','fetch',js)(exports,
    id=>id.startsWith('@/')?load(id.slice(2)):require(id),{env:mock.env||{}}, mock.fetch)
  return exports
}
const {answers,bestMatch} = load('lib/questions')
const {notes} = load('lib/notes')
const pages=['/','/about','/now','/projects','/projects/witlyn','/projects/client-follow-up','/writing',...notes.map(n=>'/writing/'+n.slug)]
const manifest = JSON.parse(read('.next/routes-manifest.json'))
const allowed = new Set(pages.concat(['/contact','/resume.pdf']))
let images=0, links=0
for(const page of pages){
  const html=read('.next/server/app'+(page==='/'?'/index':page)+'.html')
  const dom=parse(html)
  assert.equal(dom.querySelectorAll('h1').length,1,page)
  assert.equal(dom.querySelectorAll('#mobile-menu').length,1,page)
  assert.equal(dom.querySelectorAll('.askPanel').length,1,page)
  assert(!html.includes('30s faster onboarding'))
  assert(!html.includes('7 clicks'))
  assert(!html.includes('undefined/'))
  const canonical=dom.querySelector('link[rel=canonical]').getAttribute('href')
  assert.equal(new URL(canonical).pathname,page)
  assert.equal(new URL(dom.querySelector('meta[property=og:url]').getAttribute('content')).pathname,page)
  assert.equal(dom.querySelector('title').text,dom.querySelector('meta[property=og:title]').getAttribute('content'))
  for (const a of dom.querySelectorAll('a')){
    const href=a.getAttribute('href')
    if(href?.startsWith('/')){assert(allowed.has(href.split('#')[0]),href);links++}
  }
  for(const img of dom.querySelectorAll('img')){
    const url=new URL(img.getAttribute('src'),canonical)
    const src=url.searchParams.get('url')||url.pathname
    assert(fs.existsSync('public'+src),src)
    assert(img.getAttribute('alt'),src)
    images++
  }
}
assert(fs.existsSync('.next/server/app/contact/page.js'))
for(const [path,target] of Object.entries({'/work':'/projects','/work/solae':'/projects/witlyn','/insights':'/writing','/consulting':'/contact','/membership':'/contact','/resume':'/resume.pdf'})){
  assert(manifest.redirects.some(r=>new RegExp(r.regex).test(path)&&r.destination===target),path)
}
answers.forEach((a,id)=>{
  assert.equal(bestMatch(a.question),id)
  assert(allowed.has(a.link.split('#')[0]))
})
assert.equal(bestMatch('Does he speak about marble flooring?'),-1)
assert.equal(bestMatch('Is Sakib available remotely?'),2)
assert.equal(bestMatch('Tell me about n8n integration'),3)
assert.equal(bestMatch('What is his Witlyn experience?'),0)
async function checkAI(){
  const query=()=>new NextRequest('https://example.org/api/ask',{method:'POST',body:JSON.stringify({question:'Tell me about Witlyn'})})
  assert.equal((await load('app/api/ask/route').POST(query())).status,503)
  for(const [content,id] of [['0',0],['999',-1],['-1',-1],['invented answer',undefined]]){
    const route=load('app/api/ask/route',{env:{PORTFOLIO_AI:'enabled',OPENAI_API_KEY:'stub'},fetch:async()=>({ok:true,json:async()=>({choices:[{message:{content}}]})})})
    const r=await route.POST(query())
    assert.equal((await r.json()).id,id)
  }
}
checkAI().then(()=>console.log({pages:pages.length,links,images,answers:answers.length,redirects:6,aiMocks:4})).catch(e=>{console.error(e);process.exitCode=1})
