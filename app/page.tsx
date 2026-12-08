'use client';

import { useRef, useState } from 'react';

const prompt = `Create my personal AI Wrapped for 2026 using the conversation history you can access with me. Make it witty, warm, specific, and easy to scan.

Include:
• Verified usage patterns and topics. Label estimates and say when information is unavailable.
• Three memorable moments from my actual messages: a funny or unusual question, a surprising turn, and one that reveals how I think. Never invent quotes.
• A playful personality title, with evidence from my history.
• An affectionate roast of my habits. Avoid sensitive personal traits.
• A balanced AI reliance reflection based on observable behavior. Do not diagnose addiction or treat message frequency as proof of dependency.
• Three practical suggestions for using AI more intentionally next year.

Be honest about what history you can access. If you cannot see my chats, say so and ask me to share an export. Do not invent statistics or memories.`;

type Stage = 'platform' | 'prompt' | 'waiting';

export default function Home() {
  const [stage, setStage] = useState<Stage>('platform');
  const [platform, setPlatform] = useState('ChatGPT');
  const promptRef = useRef<HTMLTextAreaElement>(null);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStage('waiting');
    } catch {
      promptRef.current?.select();
      document.execCommand('copy');
      setStage('waiting');
    }
  }

  function restart() { setStage('platform'); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  if (stage === 'waiting') return <main className="handoffPage">
    <header className="nav"><a className="brand" href="#" onClick={restart}>AI WRAPPED <span>2026</span></a><span className="stepCount">02 / 02 · PASTE</span></header>
    <section className="handoff">
      <div className="stepVisual"><span className="stepPill"><i/> PROMPT COPIED</span><div className="handoffIcon" aria-hidden="true"><span>↗</span><i>AI</i></div></div>
      <h1>Now, paste it<br/>into your AI.</h1>
      <p className="handoffText">Open {platform} in a new chat and paste the prompt. When your Wrapped is ready, come back here.</p>
      <a className="openAiButton" href={platform === 'ChatGPT' ? 'https://chatgpt.com/' : platform === 'Claude' ? 'https://claude.ai/new' : 'https://gemini.google.com/'} target="_blank" rel="noreferrer">Open {platform} <span>↗</span></a><div className="pasteHint"><span className="pasteKey">⌘</span><span className="pasteKey">V</span><span>THEN PASTE THE PROMPT</span></div>
      <div className="waitCard"><span className="waitDot"/><p><strong>Take your time.</strong><br/>Come back when your Wrapped is ready.</p></div>
      <button className="quietButton" onClick={restart}>← Back to the prompt</button>
    </section>
    <footer className="handoffFooter"><span>AI WRAPPED · 2026</span><span>YOUR HISTORY STAYS WITH YOUR AI</span></footer>
  </main>;

  return <main className="page">
    <header className="nav"><a className="brand" href="#top">AI WRAPPED <span>2026</span></a><span className="stepCount">{stage === 'platform' ? '01 / 02 · CHOOSE AI' : '02 / 02 · COPY PROMPT'}</span></header>
    <section className="hero" id="top">
      <div className="heroCopy"><p className="heroLabel">2026 AI WRAPPED</p><h1>{stage === 'platform' ? <>Your year with AI.<br/><em>Exposed.</em></> : <>Your prompt is<br/><em>ready.</em></>}</h1><p className="lede">{stage === 'platform' ? 'Your questions, obsessions, and late-night ideas—turned into a personal year in review.' : `Your ${platform} prompt is ready. Copy it to continue.`}</p></div>
      <div className="heroVisual" aria-hidden="true"><div className="heroGlow"/><div className="heroStar starOne">✳</div><div className="heroStar starTwo">✦</div><div className="heroBlob"><span>2026</span><strong>AI<br/>WRAPPED</strong><i>your year, exposed.</i></div><div className="heroSticker">THE<br/>RECEIPTS<br/>ARE IN ↗</div><div className="heroScribble">〰</div></div>
    </section>
    {stage === 'platform' ? <section className="platformSection" id="prompt"><h2>First, choose your AI</h2><p className="sectionLead">We’ll make the prompt fit where you chat.</p><div className="platformGrid">{['ChatGPT','Claude','Gemini'].map((name,i)=><button key={name} className={`platformCard platform${i+1} ${platform===name?'selected':''}`} onClick={()=>{setPlatform(name);setStage('prompt')}}><span className="platformGlyph">{['✳','◉','✦'][i]}</span><strong>{name}</strong><span className="platformArrow">↗</span></button>)}</div><p className="privacyLine"><span>◉</span> Your chats stay with your AI. This page never receives your history.</p></section> : <section className="promptSection" id="prompt"><button className="backChoice" onClick={()=>setStage('platform')}>← Change AI</button><div className="promptHeading"><div><h2>Your prompt is ready.</h2><p>Copy it, open {platform}, and paste it into a new chat.</p></div><div className="promptNumber">02<span> / 02</span></div></div>
      <div className="promptBox"><textarea ref={promptRef} aria-label="AI Wrapped prompt" value={prompt} readOnly onFocus={e=>e.currentTarget.select()}/><div className="promptActions"><span>MADE FOR {platform.toUpperCase()}</span><button onClick={()=>void copyPrompt()}><span>Copy & continue</span><b>↗</b></button></div></div>
      <p className="privacyLine"><span>◉</span> Your chats stay with {platform}. This page never receives your history.</p>
    </section>}
    
    <footer><a className="brand" href="#top">AI WRAPPED <span>2026</span></a><span>MADE FOR A MORE THOUGHTFUL YEAR WITH AI.</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
