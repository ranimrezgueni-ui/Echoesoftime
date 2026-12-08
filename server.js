const express=require('express'),cors=require('cors');
const app=express();app.use(cors());app.use(express.json({limit:'8mb'}));
const KEY=process.env.ANTHROPIC_API_KEY,MODEL=process.env.MODEL||'claude-sonnet-5-5';
const hits=new Map();
app.post('/api/research',async(req,res)=>{
  const ip=req.ip,now=Date.now(),h=(hits.get(ip)||[]).filter(t=>now-t<36e5);
  if(h.length>=20)return res.status(429).json({error:'rate'});h.push(now);hits.set(ip,h);
  const{prompt,image}=req.body||{};
  if(!prompt||String(prompt).length>6000)return res.status(400).json({error:'bad'});
  const content=[];
  if(image)content.push({type:'image',source:{type:'base64',media_type:'image/jpeg',data:image}});
  content.push({type:'text',text:prompt});
  try{
    const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',
      headers:{'content-type':'application/json','x-api-key':KEY,'anthropic-version':'2023-06-01'},
      body:JSON.stringify({model:MODEL,max_tokens:2000,messages:[{role:'user',content}]})});
    if(!r.ok)return res.status(502).json({error:'upstream'});
    const j=await r.json(),t=(j.content||[]).map(c=>c.text||'').join('');
    res.json(JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1)));
  }catch(e){res.status(500).json({error:'fail'})}
});
app.get('/',(q,r)=>r.send('Echoes of Time API OK'));
app.listen(process.env.PORT||3000);
