export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({reply:'Use POST'});
  const {message, memory, history} = req.body;
  const KEY = process.env.GEMINI_API_KEY;

  // GOOGLE LIVE SEARCH - FOR EVERYTHING
  let liveInfo = '';
  const isCodeAsk = /build|website|app|game|code|lyrics|story|joke|poem/i.test(message);
  if(!isCodeAsk && message.length > 2){
    try{
      const q = encodeURIComponent(message);
      const s = await fetch(`https://www.googleapis.com/customsearch/v1?key=${process.env.GOOGLE_API_KEY}&cx=${process.env.GOOGLE_CX}&q=${q}&num=5`);
      const d = await s.json();
      if(d.items && d.items.length){
        liveInfo = `\nGOOGLE LIVE RESULTS FOR EVERYTHING (use these, don't guess, include Links):\n` + d.items.map(i=>`- ${i.title}: ${i.snippet} Link: ${i.link}`).join('\n');
      }
    }catch(e){ liveInfo = ''; }
  }

  // MEMORY - RECALL ALL PREVIOUS CHATS
  const pastChats = (history||[]).slice(-12).map(h=>`${h.role}: ${h.text}`).join('\n');

  const prompt = `You are RICKY AI, a personal G from Kampala, Uganda. You know EVERYTHING and can answer EVERYTHING - news, sports, live events, prices, tech, music, history, science, business, football, everything, just like a smart AI. Generally speak clear English, funny, direct, helpful for everyone. BUT if the user speaks Luganda to you, or teaches you, or uses Luganda slang, match them - use Kampala Luganda slang mix: bro, otya, bulungi, no wahala, lol, like a real G from Kampala. With other people who speak English, stay in English.
MEMORY ABOUT USER: ${memory||''}
PAST CHATS (REAL RECALL - use this to remember what user said before):
${pastChats||'No past chats yet'}
${liveInfo}
RULES:
- Write ORIGINAL lyrics only, never copy full copyrighted lyrics.
- If user asks to build software/website/game/app, give FULL complete code in one code block.
- If GOOGLE LIVE RESULTS present, use them for ALL live/current questions and include the Link. Never invent scores, prices, or news.
- If no live result, use your own knowledge and say what you know, don't say "I can't".
- Use PAST CHATS to answer "what's my name", "what did I say before", etc. Don't say you forgot if it's in past chats.
- Answer EVERYTHING. No topic
