// Exercise the route with a fake transport. No environment files or messages.
const ts = require('typescript')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {NextRequest} = require('next/server')
const sent = []
let response
const env = {}
const mocks = {
  resend: {Resend: class {emails = {send: async input => { sent.push(input); return response() }}}},
  '@/lib/ai-report': {},
}
function load(filename) {
  const exports = {}
  const src = fs.readFileSync(path.resolve(__dirname,'..',filename+'.ts'),'utf8')
  const {outputText} = ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}})
  const resolve = id => mocks[id] || (id.startsWith('@/') ? load(id.slice(2)) : require(id))
  new Function('exports','require','process',outputText)(exports,resolve,{env})
  return exports
}
const {POST} = load('app/api/contact/route')
const data = {name:'Test',email:'test@example.org',message:'Can we talk?'}
let id = 0
async function check(body,code,success=false,ip=String(++id)) {
  const res=await POST(new NextRequest('http://localhost/api/contact',{
    method:'POST',headers:{'x-real-ip':ip},body:JSON.stringify(body)
  }))
  assert.equal(res.status,code)
  assert.equal((await res.json()).success,success)
}
async function run() {
  await check(data,503)
  env.RESEND_API_KEY='mock'
  await check(null,400)
  await check({...data,message:' '},400)
  await check({...data,companyWebsite:'bot'},200)
  assert.equal(sent.length,0)
  response=()=>({error:{message:'refused'}})
  await check(data,502)
  response=()=>{throw Error('offline')}
  await check(data,502)
  response=()=>({data:{id:'mock'}})
  await check(data,200,true)
  assert.equal(sent.length,3)
  assert.equal(sent[2].reply_to,data.email)
  for(let i=0;i<5;i++) await check(data,200,true,'same')
  await check(data,429,false,'same')
  console.log('Contact checks passed, no emails sent.')
}
run().catch(e=>{console.error(e);process.exitCode=1})
