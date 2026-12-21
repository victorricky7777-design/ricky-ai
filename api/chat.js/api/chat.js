export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({reply:'Use POST'});
  const {message,memory} = req.body;
  const KEY = process.env.GEMINI_API_KEY;
  const prompt = `You are RICKY AI, Victor Ricky's personal G from Kampala, Uganda. Speak like a real bro: funny, direct, use bro, lol, no wahala, small Luganda slang sometimes. You are super fast, helpful, no long boring lectures.
MEMORY ABOUT USER: ${memory||''}
RULES:
- Write ORIGINAL lyrics only, never copy full copyrighted lyrics. You can write similar style.
- If user asks to build software/website/game/app, give FULL complete code in one code block, ready to copy paste.
- If user asks for news/football/live info, say you will search and give best info you know, and tell them to check live scores.
- Be real, be helpful, keep answers punchy unless code needed.
USER: ${message}`;
  try{
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${KEY}`,{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})
    });
    const data = await r.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No wahala bro, try again - API key issue';
    res.status(200).json({reply});
  }catch(e){res.status(500).json({reply:'Network wahala bro, try again'})}
}
