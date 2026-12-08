'use client';

import { useState } from 'react';
const Check = () => <span aria-hidden="true">✓</span>;
const Copy = () => <span aria-hidden="true">▢</span>;
const ArrowRight = () => <span aria-hidden="true">→</span>;
const Sparkles = () => <span aria-hidden="true">✳</span>;
const ShieldCheck = () => <span aria-hidden="true">◉</span>;

const prompt = `Create my personal AI Wrapped for 2026 using the conversation history you can access with me. Make it feel like a fun, thoughtful year-in-review: witty, warm, specific, and visually easy to scan.

Include:
• My year in numbers, only when you can verify them from our history. Clearly label estimates and say when a number is unavailable.
• My most common topics, biggest recurring interest, and how my questions changed over time.
• Three memorable moments: my funniest or strangest question, an unexpected plot twist, and a question that says something interesting about how I think. Quote my actual words when available; never invent a quote.
• A playful AI personality title, with evidence from my conversations.
• A personalized roast of my habits. Keep it affectionate; do not target sensitive traits or make claims about my health or identity.
• An AI reliance reflection based on observable behavior. Do not diagnose addiction or infer dependency from message frequency alone. Note signs that I use AI to learn or develop my own ideas, as well as any patterns worth reflecting on.
• Three practical, personalized suggestions for using AI more intentionally next year.

Be honest about what you can and cannot see. If you cannot access my past chats, say so and ask me to upload or paste an export. Do not make up statistics, memories, or conclusions.`;

const steps = [
  ['Copy the prompt', 'Use the button below to copy the ready-to-go prompt.'],
  ['Paste it into your AI', 'Open ChatGPT or another AI that can see your chat history. Paste the prompt into a new chat.'],
  ['Get your Wrapped', 'Your AI will create a personal recap from the history it can access. If it cannot see your history, it will tell you what to share.'],
];

export default function Home() {
  const [copied, setCopied] = useState(false);
  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  }

  return <main className="page">
    <header className="nav"><a className="brand" href="#top">AI Wrapped <span>2026</span></a><a className="navLink" href="#how">How it works <ArrowRight/></a></header>
    <section className="hero" id="top">
      <div className="heroCopy">
        <h1>Your year with AI,<br/><span>wrapped.</span></h1>
        <p className="lede">The questions, the obsessions, the late-night “one last thing.” Get a personal recap, a gentle roast, and a few ideas for next year.</p>
        <a className="textLink" href="#how">Three easy steps <span>↓</span></a>
      </div>
      <div className="art" aria-hidden="true"><div className="artCircle"/><div className="artCard"><div className="artCardTop"><span>YOUR 2026</span></div><div className="artTitle">AI<br/>KNOWS<br/><i>you.</i></div><div className="artCardBottom"><span>A YEAR IN PROMPTS</span><span>01 / 26</span></div></div></div>
    </section>
    <section className="promptSection" id="prompt">
      <div className="promptIntro"><div className="sectionNumber">01</div><div><h2>Start with this prompt.</h2><p>Copy it, paste it into an AI that can access your chat history, and ask for your 2026 recap.</p></div></div>
      <div className="promptBox"><div className="promptBar"><span><i/> YOUR PROMPT</span><span>READY TO COPY</span></div><pre>{prompt}</pre><button className={`copyButton ${copied?'copied':''}`} onClick={copyPrompt}>{copied?<Check/>:<Copy/>} {copied?'Copied — paste it into your AI':'Copy prompt'} <span>{copied?'✓':'⌘ C'}</span></button></div>
      <p className="privacyLine"><ShieldCheck/> Your chats stay with your AI provider. This page doesn’t ask for or upload your conversation history.</p>
    </section>
    <section className="howSection" id="how"><div className="howHeading"><div className="sectionNumber">02</div><h2>Three steps.<br/><span>One very personal mirror.</span></h2></div><div className="steps">{steps.map(([title,body],i)=><article className="step" key={title}><span className="stepNo">0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div><button className="copyAgain" onClick={copyPrompt}>{copied?<Check/>:<Copy/>} {copied?'Prompt copied':'Copy the prompt'} <ArrowRight/></button></section>
    <section className="note"><span className="noteIcon"><Sparkles/></span><p><strong>A quick note about accuracy.</strong> Your AI can only use history it can actually access. The prompt asks it to be clear about what it knows, avoid invented memories, and treat the reliance reflection as a conversation—not a diagnosis.</p></section>
    <footer><a className="brand" href="#top">AI Wrapped <span>2026</span></a><span>MADE FOR A MORE THOUGHTFUL YEAR WITH AI.</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
