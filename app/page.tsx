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

type Stage = 'ready' | 'copied' | 'waiting' | 'done';

export default function Home() {
  const [stage, setStage] = useState<Stage>('ready');
  const promptRef = useRef<HTMLTextAreaElement>(null);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStage('waiting');
      window.setTimeout(() => setStage(current => current === 'waiting' ? 'waiting' : current), 0);
    } catch {
      promptRef.current?.select();
      document.execCommand('copy');
      setStage('waiting');
    }
  }

  function restart() { setStage('ready'); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  if (stage === 'waiting' || stage === 'done') return <main className="handoffPage">
    <header className="nav"><a className="brand" href="#" onClick={restart}>AI WRAPPED <span>2026</span></a><span className="stepCount">STEP 2 OF 2</span></header>
    <section className="handoff">
      <div className="stepVisual"><span className="stepPill"><i/> PROMPT COPIED</span><div className="handoffIcon" aria-hidden="true"><span>↗</span><i>AI</i></div></div>
      <h1>Now, paste it<br/>into your AI.</h1>
      <p className="handoffText">Open ChatGPT or another AI that can see your conversations. Start a new chat and paste the prompt. We’ll be right here.</p>
      <div className="pasteHint"><span className="pasteKey">⌘</span><span className="pasteKey">V</span><span>PASTE YOUR PROMPT IN THE CHAT</span></div>
      <div className="waitCard"><span className="waitDot"/><p><strong>Take your time.</strong><br/>Come back when your Wrapped is ready.</p></div>
      <button className="quietButton" onClick={restart}>← Back to the prompt</button>
    </section>
    <footer className="handoffFooter"><span>AI WRAPPED · 2026</span><span>YOUR HISTORY STAYS WITH YOUR AI</span></footer>
  </main>;

  return <main className="page">
    <header className="nav"><a className="brand" href="#top">AI WRAPPED <span>2026</span></a><span className="stepCount">STEP 1 OF 2</span></header>
    <section className="hero" id="top">
      <div className="heroCopy"><p className="heroLabel">YOUR YEAR WITH AI</p><h1>Make your year<br/>make <em>sense.</em></h1><p className="lede">Get the highlights, the habits, and a lovingly honest roast. One prompt gets your AI Wrapped started.</p><button className="primaryButton" onClick={()=>document.getElementById('prompt')?.scrollIntoView({behavior:'smooth'})}>Get started <span>↓</span></button></div>
      <div className="art" aria-hidden="true"><div className="artGlow"/><div className="artOrb orbOne"/><div className="artOrb orbTwo"/><div className="artCore"><span>YOUR<br/>YEAR</span><i>in AI</i></div><div className="artOrbit orbitA"/><div className="artOrbit orbitB"/></div>
    </section>
    <section className="promptSection" id="prompt"><div className="promptHeading"><div><p className="sectionLabel">THE ONLY THING YOU NEED</p><h2>Copy this prompt.</h2><p>Then paste it into an AI that can access your conversation history.</p></div><div className="promptNumber">01<span> / 02</span></div></div>
      <div className="promptBox"><textarea ref={promptRef} aria-label="AI Wrapped prompt" value={prompt} readOnly onFocus={e=>e.currentTarget.select()}/><div className="promptActions"><span>READY WHEN YOU ARE</span><button onClick={()=>void copyPrompt()}><span>Copy prompt</span><b>↗</b></button></div></div>
      <p className="privacyLine"><span>◉</span> Your chats stay with your AI. This page never receives your history.</p>
    </section>
    <section className="howSection"><div className="howTitle"><p className="sectionLabel">THEN, YOU’RE OFF</p><h2>Two small steps.<br/><em>One big recap.</em></h2></div><div className="miniSteps"><div><span>01</span><p><strong>Copy</strong> the prompt above.</p></div><div><span>02</span><p><strong>Paste</strong> it into your AI. Come back when it’s done.</p></div></div></section>
    <footer><a className="brand" href="#top">AI WRAPPED <span>2026</span></a><span>MADE FOR A MORE THOUGHTFUL YEAR WITH AI.</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
