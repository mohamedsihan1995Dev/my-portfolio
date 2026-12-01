// Optional Vercel serverless email delivery. No secrets belong in Angular source.
const topics = new Set(['Project inquiry','Job opportunity','Collaboration','General inquiry']);
const recipient = 'mohamedsihan1995@gmail.com';
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  const key=process.env.RESEND_API_KEY, from=process.env.CONTACT_FROM_EMAIL;
  if(req.method==='GET')return res.status(200).json({available:Boolean(key&&from)});
  if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return res.status(405).json({sent:false});}
  if(!key||!from)return res.status(503).json({sent:false,error:'Email delivery is not configured.'});
  let body=req.body;
  try{if(typeof body==='string'){if(body.length>15000)return res.status(413).json({sent:false});body=JSON.parse(body);}}catch{return res.status(400).json({sent:false});}
  if(!body||typeof body!=='object'||Array.isArray(body))return res.status(400).json({sent:false});
  const {name,email,topic,message,website}=body;
  if(website)return res.status(400).json({sent:false});
  if(typeof name!=='string'||!name.trim()||name.length>100||typeof email!=='string'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!topics.has(topic)||typeof message!=='string'||!message.trim()||message.length>3000)return res.status(400).json({sent:false,error:'Invalid form fields.'});
  try{
    const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({from,to:[recipient],reply_to:email,subject:`Portfolio inquiry: ${topic}`,text:`Name: ${name.trim()}\nEmail: ${email}\nTopic: ${topic}\n\n${message.trim()}`}),signal:AbortSignal.timeout(10000)});
    if(!result.ok)return res.status(502).json({sent:false,error:'Email provider rejected the request.'});
    return res.status(200).json({sent:true});
  }catch{return res.status(502).json({sent:false,error:'Email delivery unavailable.'});}
}
