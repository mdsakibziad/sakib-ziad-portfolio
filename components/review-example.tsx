'use client'

import { useState } from 'react'
const examples = [
  {label:'Request',note:'Friday would be ideal. Can your designer check?',status:'Needs confirmation',reply:'I’ll check Friday with our designer and get back to you with a confirmed delivery date.',why:'The client gave a preference. The designer still needs to check capacity.'},
  {label:'Estimate',note:'We should have a first draft by Friday if the assets arrive tomorrow.',status:'Conditional estimate',reply:'We’re aiming for Friday, subject to receiving the assets tomorrow. I’ll confirm once they arrive.',why:'A dependency is still open. Dropping it would change the meaning of the estimate.'},
  {label:'Commitment',note:'Our designer confirmed capacity. We agreed to send the first draft by Friday.',status:'Confirmed in the notes',reply:'As agreed, we’ll send the first draft by Friday.',why:'The notes explicitly record both capacity and agreement. The reviewer still checks the draft.'}
]

export function ReviewExample(){
  const [index,choose]=useState(0)
  const example=examples[index]
  return <section className="example">
    <p className="micro">Interactive concept · Three sample notes</p>
    <h2>Is Friday confirmed?</h2>
    <div role="group" aria-label="Choose a sample note" className="choices">{examples.map((x,i)=>
      <button key={x.label} aria-pressed={i===index} onClick={()=>choose(i)}>{x.label}</button>)}</div>
    <div aria-live="polite" aria-atomic="true">
      <div className="workGrid">
        <div><p className="micro">Source note</p><blockquote>“{example.note}”</blockquote><strong>{example.status}</strong></div>
        <div><p className="micro">Suggested reply</p><blockquote>“{example.reply}”</blockquote></div>
      </div>
      <p className="mt-5 text-base">{example.why}</p>
    </div>
    <p className="text-sm mt-4 text-[#515a56]">These examples are prewritten. Nothing is sent.</p>
  </section>
}
