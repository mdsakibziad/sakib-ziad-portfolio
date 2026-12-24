export const answers = [
  {question:'What did Sakib do at Witlyn?', terms:'witlyn founder campaigns campaign assets creative strategy visual visuals production solae lipéa aura',answer:'Sakib founded Witlyn and directed five independent campaigns covering 135+ assets. He wrote briefs, planned shots and reviewed labels, packaging and continuity. These were self-initiated campaigns.',link:'/projects/witlyn',source:'Witlyn case study'},
  {question:'How does he evaluate AI?', terms:'evaluation evaluations evaluate evals testing test accuracy trust check safety errors risk metrics hallucination',answer:'For Client Follow-Up, Sakib proposes comparing an AI draft with a checklist. He would measure review time, missed actions and unsupported promises, and hold release if false commitments survive review.',link:'/projects/client-follow-up',source:'Evaluation plan'},
  {question:'Is he open to remote roles?',terms:'availability available remote hire hiring roles role job opportunities full-time work remotely',answer:'He is open to remote roles in AI product management, product operations and AI implementation. He wants to work closely with customers and engineers on tools for sales, support or service delivery.',link:'/now',source:'Current focus'},
  {question:'What tools does he use?',terms:'tools stack technical automation n8n api apis llm llms technology python skills technologies prompt integration',answer:'He uses n8n, APIs and language models to explore automation. In his follow-up concept, he combines language understanding with explicit rules and a human review step.',link:'/about',source:'Background and tools'},
  {question:'What projects can I see?',terms:'project projects portfolio examples builds built case studies',answer:'Start with the Witlyn campaign review, then try three examples in Client Follow-Up. The project index also includes a Bangla–English voice design exploration.',link:'/projects',source:'All projects'},
  {question:'How does Client Follow-Up work?',terms:'friday deadlines deadline follow recap commitment commitments promise client assistant',answer:'The concept places a source quote beside each proposed date so an account manager can distinguish a request from a commitment. It includes three prewritten examples and an evaluation plan.',link:'/projects/client-follow-up',source:'Review example'},
  {question:'How can I contact Sakib?',terms:'email linkedin reach contact interview talk message connect',answer:'Email Sakib at mdsakibziad@gmail.com or use the LinkedIn link on the contact page.',link:'/contact',source:'Contact Sakib'},
  {question:'What is his background?',terms:'who bio background career sales education university degree experience studied lincoln myeureka',answer:'Sakib studied computer science with a focus on AI at Lincoln University College in Malaysia. His experience includes customer sales at MyEureka, software sales and founding Witlyn.',link:'/about',source:'About Sakib'},
  {question:'What is the bilingual project?',terms:'bangla bilingual voice languages reminder avatar',answer:'Sakib explored a Bangla–English assistant that asks the user to resolve ambiguous times before saving a reminder. This is a design exploration.',link:'/projects#voice',source:'Voice exploration'},
  {question:'Where is his résumé?',terms:'resume résumé cv download',answer:'The one-page résumé lists experience, project status, tools and education.',link:'/resume.pdf',source:'Open résumé'},
  {question:'What has he written?',terms:'writing articles written essays posts blog',answer:'His essays cover the difference between requests and promises, how to review AI visuals and the time spent correcting drafts.',link:'/writing',source:'Read the essays'}
]
export function bestMatch(question:string){
  const exact=answers.findIndex(a=>a.question.toLowerCase()===question.trim().toLowerCase())
  if(exact>=0)return exact
  const tokens = new Set(question.toLowerCase().split(/[^\p{L}\p{N}]+/u))
  let score=0, id=-1
  answers.forEach((item,i)=>{
    const value = item.terms.split(' ').reduce((n,w)=>n+(tokens.has(w)?(w==='work'||w==='assistant'?0.2:1):0),0)
    if(value>score && value>=1){score=value; id=i}
  })
  return id
}
