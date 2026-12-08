export type WrappedReport = {
  conversations: number; userMessages: number; activeDays: number; longest: number; lateNightShare: number;
  topThemes: string[]; archetype: string; roast: string; reliance: string; question: string; tips: string[];
  months: {name:string;count:number}[];
};
type Message = {author?:{role?:string};message?:{author?:{role?:string};content?:{parts?:unknown[]};create_time?:number;metadata?:{message_type?:string}};create_time?:number;content?:{parts?:unknown[]}};
type Conversation = {mapping?:Record<string,{message?:Message}>;messages?:Message[];title?:string;create_time?:number};
const asText=(m:Message)=>{const parts=m.message?.content?.parts??m.content?.parts??[];return parts.filter((p):p is string=>typeof p==='string').join(' ').trim()};
function flatten(c:Conversation):Message[]{if(Array.isArray(c.messages))return c.messages;if(c.mapping&&typeof c.mapping==='object')return Object.values(c.mapping).flatMap(n=>n.message?[n.message]:[]);return[]}
const themes:[string,RegExp][]=[['Work & ideas',/\b(work|career|business|startup|project|meeting|strategy|marketing|client|team|office|company)\b/i],['Writing',/\b(write|writing|email|essay|draft|rewrite|proofread|story|copy|tone|grammar)\b/i],['Learning',/\b(explain|learn|study|teach|understand|homework|course|lesson|exam|research)\b/i],['Code & tech',/\b(code|coding|program|javascript|python|typescript|react|api|bug|software|website|app)\b/i],['Life admin',/\b(plan|schedule|organize|budget|recipe|cook|travel|itinerary|shopping|calendar|routine)\b/i],['Big feelings',/\b(feel|feeling|relationship|anxiety|stress|confidence|advice|friend|family|partner|lonely)\b/i]];
export function analyzeConversations(raw:unknown):WrappedReport{
  let conversations:Conversation[]=[];
  if(Array.isArray(raw)) conversations=raw as Conversation[];
  else if(raw&&typeof raw==='object'){
    const o=raw as Record<string,unknown>;
    if(Array.isArray(o.conversations))conversations=o.conversations as Conversation[];
    else if(o.mapping||o.messages)conversations=[o as Conversation];
  }
  const all=conversations.flatMap(flatten),user=all.filter(m=>(m.message?.author?.role??m.author?.role)==='user'&&asText(m));
  const dates=user.map(m=>{const x=m.message?.create_time??m.create_time;return typeof x==='number'?new Date(x*1000):null}).filter((d):d is Date=>!!d&&!isNaN(d.valueOf()));
  const days=new Set(dates.map(d=>d.toISOString().slice(0,10))).size;
  const counts=new Map<string,number>();for(const t of user.flatMap(m=>themes.filter(([,re])=>re.test(asText(m))).map(([name])=>name)))counts.set(t,(counts.get(t)??0)+1);
  const top=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([name])=>name);
  const after10=dates.filter(d=>d.getHours()>=22||d.getHours()<5).length, late=Math.round(after10/Math.max(1,dates.length)*100);
  const titleCounts=new Map<string,number>();for(const c of conversations){const title=c.title?.trim();if(title&&title.length>3)titleCounts.set(title,(titleCounts.get(title)??0)+1)}
  const repeated=[...titleCounts].sort((a,b)=>b[1]-a[1]).find(([,n])=>n>1)?.[0];
  const question=user.map(asText).sort((a,b)=>a.length-b.length).filter(t=>t.length>18&&t.length<180).sort((a,b)=>((b.match(/\?/g)||[]).length)-((a.match(/\?/g)||[]).length))[0]??'Could you make this a little clearer, a little shorter, and somehow more like me?';
  const c=conversations.length, topText=top.join(', ').toLowerCase();
  let archetype=c>240?'The Prompt Perfectionist':c>100?'The Curious Co-Pilot':c>35?'The Thoughtful Collaborator':'The Occasional Oracle';
  if((counts.get('Work & ideas')??0)>100&&c>80)archetype='The CEO of Overthinking';
  if((counts.get('Learning')??0)>(counts.get('Work & ideas')??0)*1.5&&c>35)archetype='The Homework Survivor';
  const roast=repeated?`You’ve returned to “${repeated.slice(0,68)}” more than once. At this point, you two should probably just make a shared document.`:late>30?`A third of your chats happen after 10 p.m. Your “quick question” hour is apparently a whole time zone.`:c>140?`You opened ${c} conversations. “One quick question” has become a very successful long-running series.`:`You have ${c} conversations. Curiosity is free; apparently so is asking one more follow-up.`;
  const reliance=c>250?'AI shows up frequently across your year. That can be useful, but frequency alone cannot tell whether it supports or replaces your judgment. Notice when you bring your own first draft, and when you ask AI to decide for you.':c>80?'You return to AI regularly, and your history spans '+(topText||'several topics')+'. Frequency alone is not a measure of dependence. Check whether you use it to develop your thinking, or to skip thinking you wanted to do.':'Your history looks like intentional check-ins. This is a small snapshot—not a verdict. Keep asking questions that help you learn, and make the small calls that are yours to make.';
  const tips:string[]=[];
  if((counts.get('Learning')??0)>0)tips.push('Ask for a hint or a practice question before you ask for the finished answer.');
  if((counts.get('Writing')??0)>0)tips.push('Keep your first draft. Ask AI for edits, then choose what still sounds like you.');
  if(late>20)tips.push('Set a “last prompt” time so one more question doesn’t quietly eat your evening.');
  if((counts.get('Work & ideas')??0)>30)tips.push('Pair every brainstorm with one tiny thing you’ll actually ship this week.');
  if(tips.length<3)tips.push('Try your own first answer on a low-stakes question, then use AI to challenge it.');
  if(tips.length<3)tips.push('Ask for the reasoning and a counterargument, not just a confident-sounding answer.');
  const months=Array.from({length:12},(_,i)=>({name:new Date(2026,i,1).toLocaleString('en',{month:'short'}),count:0}));
  dates.forEach(d=>{if(d.getFullYear()===2026)months[d.getMonth()].count++});
  return {conversations:c,userMessages:user.length,activeDays:days,longest:Math.max(0,...conversations.map(x=>flatten(x).length)),lateNightShare:late,topThemes:top.length?top:['A little bit of everything'],archetype,roast,reliance,question:question.slice(0,220),tips:tips.slice(0,3),months};
}
