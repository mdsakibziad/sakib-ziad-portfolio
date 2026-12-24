'use client'

import { useRef, useState } from 'react'
import { ArrowUpRight, MessageCircle, X } from 'lucide-react'
import { answers, bestMatch } from '@/lib/questions'

export function Ask({ai=false}:{ai?:boolean}){
  const ref=useRef<HTMLDialogElement>(null)
  const [query,setQuery]=useState('')
  const [id,setId]=useState<number|null>(null)
  const [busy,setBusy]=useState(false)
  const answer=id===null?null:answers[id]
  async function search(){
    if(!query.trim() || busy)return
    const index=bestMatch(query)
    if(!ai){setId(index);return}
    setBusy(true)
    try{
      const r=await fetch('/api/ask',{method:'POST',body:JSON.stringify({question:query.trim()}),headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(10000)})
      setId(r.ok?(await r.json()).id:index)
    }catch{setId(index)}finally{setBusy(false)}
  }
  return <>
    <button className="askButton" onClick={()=>ref.current?.showModal()} aria-haspopup="dialog" aria-label="Ask about Sakib’s work">
      <MessageCircle size={19}/><span>Ask Sakib</span>
    </button>
    <dialog className="askPanel" aria-label="Ask about Sakib’s work" ref={ref}>
      <div className="flex justify-between items-center">
        <h2 className="font-serif text-[34px]">Ask about my work</h2>
        <button className="min-w-11 min-h-11 grid place-items-center" aria-label="Close questions" onClick={()=>ref.current?.close()}><X size={21}/></button>
      </div>
      <p className="text-sm mt-3 text-[#515a56]">{ai?'OpenAI matches your question to a portfolio entry. Please leave out personal details.':'Search the portfolio or choose a question. Answers come from these pages.'}</p>
      <div className="my-4">{answers.slice(0,4).map((a,i)=><button className="suggest" key={a.link} disabled={busy} onClick={()=>{setQuery(a.question);setId(i)}}>{a.question}<ArrowUpRight size={14}/></button>)}</div>
      <form className="flex gap-2" onSubmit={e=>{e.preventDefault();search()}}>
        <input type="search" required value={query} onChange={e=>{setQuery(e.target.value);setId(null)}} disabled={busy} maxLength={220} aria-label="Question" placeholder="Ask about a project…" className="min-w-0 flex-1 px-3 border border-[#8a9f93] text-base"/>
        <button className="px-4 py-3 bg-[#124e41] text-white text-base" disabled={busy}>Ask</button>
      </form>
      <div aria-live="polite" className="text-base">
        {busy?<p className="mt-4">Looking up the portfolio…</p>:id!==null&&<div className="mt-5 p-4 bg-[#e7eee8]">
          <p>{answer?.answer??'I couldn’t find a matching portfolio entry. You can ask Sakib directly.'}</p>
          <a className="journal-link inline-block pt-3" href={answer?.link??'/contact'} onClick={()=>ref.current?.close()}>{answer?.source??'Contact Sakib'} ↗</a>
        </div>}
      </div>
    </dialog>
  </>
}
