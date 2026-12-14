const $=id=>document.getElementById(id), choices=['All refunds','Check closure','Awaiting payout','Review copies','Trace intake','Check amount','Explain deduction','Verify request','Explain decline','Reviewed'],match=(r,v)=>v==choices[0]||r.flags.includes(v)||v=='Reviewed'&&done.has(r.id)
let filtered=[];let done=new Set(),current
try{done=new Set(JSON.parse(localStorage.btReview||'[]'))}catch{}
choices.forEach(v=>$('filter').add(new Option(v,v)))
$('filter').value=choices[1]
function display(){
let v=$('filter').value,t=$('q').value.toLowerCase().trim(),a=rows.filter(r=>match(r,v)&&[r.id,r.agent,r.route].join(' ').toLowerCase().includes(t))
if(!$('cards').children.length){
 $('cards').innerHTML=choices.slice(0,4).map((x,i)=>{
 const group=rows.filter(r=>match(r,x))
 const months=[2,3,4,5,6].map(m=>group.filter(r=>Number(r.date.slice(5,7))===m).length)
 return `<button style="animation-delay:${i*55}ms" onclick="choose('${x}')" title="Feb to Jun by record date: ${months.join(', ')}">${x}<strong>${group.length}</strong><svg viewBox="0 0 78 40" aria-hidden="true">${months.map((n,j)=>{const h=n*38/Math.max(...months);return `<rect x="${j*16}" y="${40-h}" rx="3" width="11" height="${h}" fill="currentColor" opacity="${.48+j*.13}"/>`}).join('')}</svg></button>`
 }).join('')
}
Array.from($('cards').children).forEach((b,i)=>{b.classList.toggle('active',choices[i]===v);b.setAttribute('aria-pressed',choices[i]===v)})
filtered=a; $('count').textContent=a.length+' cases'
$('list').innerHTML=a.map(r=>`<button id="${r.id}" class=item onclick="show('${r.id}',true)"><span><b>${r.id}</b><small>${r.date}</small></span><span>${r.agent}<small>${r.date}</small></span><span>${done.has(r.id)?'✓ Reviewed':r.flags[0]||'Matched'}<small>${r.notes.length?'Open complaint':r.finance}</small></span></button>`).join('')||'No matches. Try All refunds.'
show((a.find(r=>r.id==current)||a[0])?.id)
}
function choose(v){$('filter').value=v;$('q').value='';current=null;display();$('list').scrollTop=0}
const money=n=>typeof n=='number'?'₹'+n.toLocaleString('en-IN'):'—'
function show(id,scroll){
if($(current))$(current).classList.remove('active')
current=id
if(!id){$('detail').textContent='Select a refund to review.';return}
$(id).classList.add('active')
let r=rows.find(x=>x.id==id),action=r.flags.includes('Review copies')?'Compare original entries and bank references before acting. Do not pay twice.':r.finance=='Missing'?'Support should trace the handoff. Ask Finance to check the ledger before resubmission.':r.support=='Missing'?'Find the original request and link it to this Finance entry.':r.finance=='Pending Payout'?'Ask Finance for the approval owner and next review time. Keep the agent informed.':r.finance=='Declined'?'Verify the decline reason and share the applicable policy with the agent.':r.flags.length?'Verify the requested amount, deduction authority and bank evidence before explaining the difference.':'Verify payment reference and agent notification before confirming completion.'
$('detail').innerHTML=`<section><h2>${id}</h2><small>${r.date}</small></section>${r.agent} · ${r.owner||'Unassigned'}<div class=ticket>${r.route.split('-').join('<div class=flight><span>✈</span></div>')}</div>${r.flags.map(f=>'<span class=badge>'+f+'</span> ').join('')}<table><tr><th></th><th>Support</th><th>Finance</th></tr><tr><td>Status</td><td>${r.support}</td><td>${r.finance}</td></tr><tr><td>Request / paid</td><td>${money(r.requested)}</td><td>${money(r.paid)}</td></tr><tr><td>Deduction</td><td>—</td><td>${money(r.fee)}</td></tr></table>${r.notes.map(n=>'<small>OPEN COMPLAINT</small><p>'+n+'</p>').join('')}<aside><b>Next step</b><p>${action}</p></aside><button class=primary onclick="mark()">${done.has(id)?'Undo review':'Mark reviewed'}</button>`
if(scroll&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('detail').animate([{opacity:.5,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:240})
if(scroll&&innerWidth<=1000)$('detail').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
function mark(){if(done.has(current))done.delete(current);else done.add(current);try{localStorage.btReview=JSON.stringify([...done])}catch{}display()}
$('q').oninput=$('filter').onchange=()=>{current=null;display();$('list').scrollTop=0}
display()
const tokens=t=>[...new Set(t.toLowerCase().match(/[a-z]{3,}/g)||[])].filter(x=>!['the','for','and','was','have','this','refund','agent','but','with'].includes(x))
const docs=samples.map(x=>tokens(x[0])),weight=x=>(1+Math.log((docs.length+1)/(1+docs.filter(d=>d.includes(x)).length)))**2,sum=d=>d.reduce((a,x)=>a+weight(x),0)
const actions={Intake:'Support · Search booking and channel history before creating a case. Return a reference.',Closure:'Finance · Trace the bank reference and handoff. Hold repeat payment.',Approval:'Finance · Identify the approver and request an ETA.',Status:'Support · Check the latest event and agree a follow-up time.',Amount:'Finance · Reconcile gross, deduction and net payment.',Decline:'Support · Verify the policy reason and explain the appeal route.'}
function predict(){
let t=$('msg').value,d=tokens(t),[score,i]=docs.map((v,i)=>[sum(v.filter(x=>d.includes(x)))/Math.sqrt(sum(d)*sum(v))||0,i]).sort((a,b)=>b[0]-a[0])[0], [phrase,label]=samples[i],id=t.match(/rf[ -]?(\d{4})/i)?.[1],r=rows.find(x=>x.id=='RF-'+id)
$('result').hidden=false
$('result').textContent=(r?r.id+' · '+r.support+' / '+r.finance:id?'No tracker match. Verify the booking.':'No reference detected. Verify the booking.')+'\n\n'+(score<.22?'Manual review · Too little matching language.':label+' · '+Math.round(score*100)+'% similarity\n'+actions[label]+'\n\nClosest example\n“'+phrase+'”')
}
;['RF-9999 I have no reference number for DEL-DXB','Bhai refund ka kya hua? BLR-MAA wala. 2 hafte ho gaye, koi jawab nahi.','RF-9000 Ticket shows closed but money not credited'].forEach((t,i)=>{let b=document.createElement('button');b.textContent=['No reference','Follow-up','Closed ticket'][i];b.onclick=()=>{$('msg').value=t;predict()};$('examples').append(b)})
$('msg').oninput=()=>$('result').hidden=true

$('export').onclick=()=>{
 const columns=['id','date','agent','route','support','finance','requested','paid','fee','owner','flags','reviewed']
 const csv=[columns.join(','),...filtered.map(r=>columns.map(k=>'"'+String(k==='reviewed'?done.has(r.id):r[k]??'').replaceAll('"','""')+'"').join(','))].join('\r\n')
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}))
 link.download='refund-queue.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
document.addEventListener('keydown',e=>{
 if($('modal').open||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return
 if(e.key==='/'){e.preventDefault();$('q').focus()}
 if(['ArrowDown','ArrowUp'].includes(e.key)&&filtered.length){
 e.preventDefault()
 const n=filtered.findIndex(r=>r.id===current)+(e.key==='ArrowDown'?1:-1)
 if(filtered[n]){show(filtered[n].id);$(current).focus({preventScroll:true});$(current).scrollIntoView({block:'nearest'})}
 }
})
