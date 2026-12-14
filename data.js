// Public interactive fixture. Every row is generated locally from an integer.
const rows=Array.from({length:749},(_,i)=>{
 const flags=[]
 const gap=i<69, pending=i>=69&&i<81||i>=87&&i<133, declined=i>=81&&i<87||i>=149&&i<154
 if(i<87)flags.push('Check closure')
 if(pending)flags.push('Awaiting payout')
 if(i>=133&&i<149)flags.push('Trace intake')
 if(i>=149&&i<154)flags.push('Explain decline')
 if(i>=154&&i<173)flags.push('Review copies')
 if(i>=173&&i<195)flags.push('Explain deduction')
 if(i>=195&&i<202)flags.push('Check amount')
 if(i>=202&&i<214)flags.push('Verify request')
 const requested=2000+(i*751)%18000,fee=flags.includes('Explain deduction')?350:0
 return {id:'RF-'+(9000+i),agent:'Demo Agency '+(i%31+1),owner:'Team '+(i%4+1),
 route:['DEL-BOM','CCU-GOI','BLR-HYD','MAA-PNQ'][i%4],
 date:'2026-0'+(2+i%5)+'-'+String(1+i%28).padStart(2,'0'),
 support:flags.includes('Trace intake')?'Missing':i>=87&&(pending||declined)?'Working':'Closed',
 finance:gap?'Missing':pending?'Pending Payout':declined?'Declined':'Refund Done',
 requested:flags.includes('Verify request')||flags.includes('Trace intake')?null:requested,
 paid:gap||pending||declined?null:requested-fee-(flags.includes('Check amount')?125:0),fee,
 flags,notes:i%7?[]:['Please confirm the payment reference for this demo booking.']}
})
const samples=[
 ['I have no reference number','Intake'],['Never got a ticket after emailing','Intake'],
 ['Bhai refund ka kya hua koi jawab nahi','Status'],['Please share an update','Status'],
 ['Ticket shows closed but money not credited','Closure'],['Marked complete still unpaid','Closure'],
 ['Waiting for manager approval','Approval'],['Payout delayed pending signoff','Approval'],
 ['Received less money than promised','Amount'],['Why was there a deduction','Amount'],
 ['Why was my refund rejected','Decline'],['Declined without explanation','Decline']]
