'use client';

import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Check, ChevronLeft, ChevronRight, FileJson2, Heart, LockKeyhole, Music2, Pause, Play, Share2, Sparkles, X } from 'lucide-react';
import { analyzeConversations, type WrappedReport } from './wrapped';

const rise: Variants = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: .68, ease: [0.22, 1, 0.36, 1] } } };
const pictures = [
  { no: '01', title: 'The numbers that expose you.', icon: '↗' },
  { no: '02', title: 'The questions you forgot.', icon: '☻' },
  { no: '03', title: 'Meet your AI personality.', icon: '✳' },
  { no: '04', title: 'We have notes.', icon: '↯' },
  { no: '05', title: 'A gentle check-in.', icon: '◎' },
  { no: '06', title: 'Your next chapter.', icon: '↗' },
];
const steps = [
  ['01', 'Bring your chat export', 'Download your conversation history from your AI platform. We’ll show you exactly how.'],
  ['02', 'Get your yearbook', 'We find the patterns, the plot twists, and the parts of your story worth a second look.'],
  ['03', 'Keep what resonates', 'Save the cards you love. Leave the rest. Your history is yours to keep—or delete.'],
];
const demoReport: WrappedReport = {
  conversations: 284, userMessages: 1287, activeDays: 207, longest: 42, lateNightShare: 18,
  topThemes: ['Work & ideas', 'Writing', 'Learning'], archetype: 'The CEO of Overthinking',
  roast: 'You asked for “a quick brainstorm” and left with 37 ideas, a new productivity system, and zero tabs closed. Iconic.',
  reliance: 'You come back often, but your history also shows curiosity and follow-up questions. That can look like a frequent companion; frequency alone can’t tell whether AI supports your thinking or replaces it. Notice when you bring your own first draft.',
  question: 'Can you make this sound more like me, but also like someone who has their life together?',
  tips: ['Try a first draft or solution before opening the chat.', 'When you ask for an answer, follow up with “help me understand why.”', 'Pick one low-stakes decision a day to make without a second opinion.'],
  months: [{name:'Jan',count:10},{name:'Feb',count:13},{name:'Mar',count:18},{name:'Apr',count:14},{name:'May',count:19},{name:'Jun',count:17},{name:'Jul',count:23},{name:'Aug',count:21},{name:'Sep',count:24},{name:'Oct',count:36},{name:'Nov',count:29},{name:'Dec',count:18}],
};

export default function Home() {
  const reduceMotion = useReducedMotion();
  const fileRef = useRef<HTMLInputElement>(null);
  const [modal, setModal] = useState(false);
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState<WrappedReport | null>(null);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const [copied, setCopied] = useState(false);
  const [music, setMusic] = useState(false);
  const [slide, setSlide] = useState(0);
  const [drag, setDrag] = useState(false);
  const animation = useMemo(() => reduceMotion ? {} : { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: .18 }, variants: rise }, [reduceMotion]);

  async function parseFile(file?: File) {
    if (!file) return;
    setError(''); setFileName(file.name); setBusy(true);
    try {
      const data = JSON.parse(await file.text());
      await new Promise(resolve => setTimeout(resolve, 950));
      const result = analyzeConversations(data);
      if (!result.conversations) throw new Error('No conversations were found. Choose the conversations.json file from your ChatGPT export.');
      setReport(result);
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not read that export. Please choose a valid conversations.json file.'); }
    finally { setBusy(false); }
  }
  function onPick(e: ChangeEvent<HTMLInputElement>) { void parseFile(e.target.files?.[0]); }
  function openUpload() { setModal(true); setReport(null); setError(''); }
  function tryDemo() { setReport(demoReport); setError(''); setBusy(false); }
  async function share() {
    const text = `My AI Wrapped: ${report?.archetype} — ${report?.conversations.toLocaleString()} conversations, and apparently I ask AI everything. See what your year says about you.`;
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2200); }
    catch { setCopied(false); }
  }

  return <>
    <header className="nav"><a href="#top" className="brand">AI WRAPPED<sup>’26</sup></a><div className="navRight"><span className="navPill">A year in prompts</span><button className={`musicToggle ${music ? 'playing' : ''}`} onClick={() => setMusic(!music)} aria-label={music ? 'Pause background music' : 'Play background music'}>{music ? <Pause size={13}/> : <Play size={13}/>}<span>{music ? 'PAUSE THE VIBE' : 'PLAY THE VIBE'}</span><AudioLines className="soundWave" size={15}/></button></div></header>
    <main id="top">
      <section className="hero">
        <div className="heroText"><motion.div {...animation} className="eyebrow"><span className="liveDot"/> YOUR 2026, IN ARTIFICIAL INTELLIGENCE <span className="eyebrowSlash">/</span> NO JUDGMENT. SOME TEASING.</motion.div>
          <motion.h1 {...animation} transition={{delay:.08}} className="heroTitle">Your AI knows<br/>a lot about <em>you.</em></motion.h1>
          <motion.p {...animation} transition={{delay:.15}} className="heroCopy">The questions. The obsessions. The 1:14 a.m. “quick questions.” See your year in AI, with the receipts.</motion.p>
          <motion.div {...animation} transition={{delay:.22}}><button className="button primaryButton" onClick={openUpload}>Get your AI Wrapped <ArrowUpRight size={17}/></button><div className="fine"><span className="greenDot"/> PRIVATE BY DESIGN <span className="fineSep">·</span> YOUR EXPORT STAYS IN YOUR BROWSER</div></motion.div>
          <motion.div className="scrollHint" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}}><ArrowDown size={13}/> SCROLL TO MEET YOUR YEAR</motion.div>
        </div>
        <div className="heroArt" aria-label="An editorial illustrated AI yearbook cover"><div className="sunShape"/><div className="orbitShape"/><motion.div className="poster" animate={reduceMotion ? {} : {rotate:[-4,-2,-4],y:[0,-7,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut'}}><div className="posterMeta"><span>PERSONAL REPORT<br/>VOL. 01 / MMXXVI</span><span>AI<br/>YEARBOOK</span></div><div className="posterMain">YOUR<br/>YEAR<br/><i>in AI</i></div><div className="posterBottom"><span>SOMEHOW, IT KNOWS.</span><div className="posterStamp">100%<br/>YOU</div></div><div className="posterTexture"/></motion.div><div className="floatTag floatTagOne">01:14 AM<br/><b>“one last thing…”</b></div><div className="floatTag floatTagTwo">DEFINITELY NOT A PHASE <ArrowUpRight size={12}/></div><span className="sparkle sparkleA">✳</span><span className="sparkle sparkleB">✳</span><div className="artCaption">A YEARBOOK WITH<br/>QUESTIONABLE RECEIPTS <span>↘</span></div></div>
      </section>
      <div className="marquee"><div className="marqueeTrack">{Array.from({length:2},(_,i)=><span className="marqueeSet" key={i}>YOUR YEAR, EXPOSED <b>✳</b> THE QUESTIONS <b>✳</b> THE PLOT TWISTS <b>✳</b> A LITTLE SELF REFLECTION <b>✳</b> FRIENDLY FIRE ONLY <b>✳</b></span>)}</div></div>
      <section className="featureSection sectionPad"><motion.div {...animation} className="sectionHeader"><div><div className="eyebrow">AN ANNUAL PERFORMANCE REVIEW. FROM YOUR CHATBOT.</div><h2>The highlight reel<br/>has <em>range.</em></h2></div><p>Real patterns from your conversations. The kind you can laugh at and actually use.</p></motion.div><div className="featureGrid">{pictures.map((card,i)=><motion.article {...animation} transition={{delay:i*.055}} key={card.no} className={`featureCard feature${i+1}`}><div className="featureTop"><span>{card.no} / {['THE NUMBERS','THE RECEIPTS','YOUR TYPE','LOVINGLY, HONESTLY','A GENTLE CHECK-IN','YOUR NEXT CHAPTER'][i]}</span><span className="featureIcon">{card.icon}</span></div><div><h3>{card.title}</h3><p>{['Your busiest month, your late-night streak, and the “quick question” that became a whole afternoon.','Your most unexpected ask, biggest plot twist, and things you absolutely did ask at 1 a.m.','Part Prompt Perfectionist? CEO of Overthinking? Your actual habits pick the archetype.','A personal roast based on your patterns. Playful, specific, and never about who you are.','A thoughtful reliance check, not a diagnosis. Frequency alone doesn’t tell the whole story.','Three small, specific ways to use AI with more intention in 2027.'][i]}</p></div></motion.article>)}</div></section>
      <section className="howSection"><div className="howInner"><motion.div {...animation}><div className="eyebrow">THE WHOLE THING TAKES A MINUTE.</div><h2>Your data,<br/><em>your call.</em></h2></motion.div><div className="stepGrid">{steps.map(([no,title,copy],i)=><motion.div {...animation} transition={{delay:i*.1}} className="step" key={no}><span className="stepNo">{no}</span><div><h3>{title}</h3><p>{copy}</p></div></motion.div>)}</div><button className="textButton" onClick={openUpload}>Okay, let’s see it <ArrowRight size={15}/></button></div><div className="howDoodle">⇢</div></section>
      <section className="storySection sectionPad"><motion.div {...animation} className="storyHead"><span className="eyebrow">SOME QUESTIONS JUST HIT DIFFERENT.</span><div className="storyControls"><button onClick={()=>setSlide((slide+2)%3)} aria-label="Previous story"><ChevronLeft size={16}/></button><button onClick={()=>setSlide((slide+1)%3)} aria-label="Next story"><ChevronRight size={16}/></button></div></motion.div><AnimatePresence mode="wait"><motion.div key={slide} initial={reduceMotion?{}:{opacity:0,x:24}} animate={{opacity:1,x:0}} exit={reduceMotion?{}:{opacity:0,x:-24}} transition={{duration:.32}} className={`quoteCard quote${slide}`}><div className="quoteNo">THE QUESTION THAT MADE US PAUSE &nbsp;·&nbsp; 0{slide+1}</div><div className="quoteMark">“</div><blockquote>{[demoReport.question,'Can you make me a 90-day plan to get my life together by Thursday?','Write an apology to my plant. It knows what it did.'][slide]}</blockquote><div className="quoteFrom">A REAL MOMENT FROM YOUR HISTORY <span>✳</span></div></motion.div></AnimatePresence><div className="storyFoot"><span>ACTUAL WORDS. CONTEXT YOU GET TO CONTROL.</span><span>{String(slide+1).padStart(2,'0')} <i>/</i> 03</span></div></section>
      <section className="privacySection"><motion.div {...animation} className="privacyCopy"><div className="privacyIcon"><LockKeyhole size={19}/></div><div className="eyebrow">YOUR CONVERSATIONS ARE PERSONAL. WE GET IT.</div><h2>Your history<br/>stays <em>yours.</em></h2><p>Your export is read locally on this device and never uploaded. AI Wrapped is for reflection and entertainment, not clinical assessment. You decide what to share, if anything.</p><button className="privacyLink" onClick={openUpload}>See how it works <ArrowUpRight size={14}/></button></motion.div><motion.div {...animation} className="privacyGraphic"><div className="privacyDisc"><div className="discGroove"/><div className="discGroove groove2"/><div className="discGroove groove3"/><div className="discLabel"><Heart size={19} fill="currentColor"/><span>MADE FOR<br/>YOUR EYES</span></div></div><div className="privacyNote">NO CLOUD<br/>NO DRAMA</div></motion.div></section>
      <section className="finalCta"><motion.div {...animation}><div className="eyebrow">A YEAR OF PROMPTS. ONE VERY PERSONAL MIRROR.</div><h2>Curious what<br/>you <em>said?</em></h2><button className="button finalButton" onClick={openUpload}>Meet your 2026 <ArrowUpRight size={17}/></button><div className="finalFoot"><span><span className="greenDot"/> FREE · PRIVATE · A LITTLE TOO ACCURATE</span><span>YOUR AI YEAR IS WAITING ↘</span></div></motion.div><div className="finalStar">✳</div></section>
    </main>
    <footer className="footer"><a href="#top" className="brand">AI WRAPPED<sup>’26</sup></a><span>YOUR YEAR, EXPOSED. <b>✳</b> A LITTLE ROAST. A LOT OF REFLECTION.</span><a href="#top" className="backTop">BACK TO TOP ↑</a></footer>
    <audio id="vibeTrack" loop preload="none" src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_946bfb4ef0.mp3?filename=lofi-study-112191.mp3" onPlay={()=>setMusic(true)} onPause={()=>setMusic(false)}/>
    <button className="audioButton" onClick={()=>{const a=document.getElementById('vibeTrack') as HTMLAudioElement; if(music){a.pause();setMusic(false)}else {void a.play().catch(()=>setMusic(false));setMusic(true)}}}><Music2 size={14}/><span>{music?'SOUND ON':'SOUND OFF'}</span><span className={`audioBars ${music?'barsOn':''}`}><i/><i/><i/><i/></span></button>
    <AnimatePresence>{modal&&<motion.div className="modalBackdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><motion.div className="modalPanel" role="dialog" aria-modal="true" aria-labelledby="modalTitle" initial={{y:20,opacity:0,scale:.98}} animate={{y:0,opacity:1,scale:1}} exit={{y:10,opacity:0}} transition={{duration:.22}}><button className="closeModal" onClick={()=>setModal(false)} aria-label="Close"><X size={19}/></button><div className="modalEyebrow"><span className="greenDot"/> STEP 01 · YOUR DATA STAYS ON THIS DEVICE</div>{report?<div className="reportView"><div className="reportKicker">YOUR 2026 AI YEARBOOK <Sparkles size={14}/></div><h2 id="modalTitle">Turns out, you’re<br/><em>{report.archetype}.</em></h2><div className="reportNumbers"><div><strong>{report.conversations.toLocaleString()}</strong><span>CONVERSATIONS</span></div><div><strong>{report.activeDays.toLocaleString()}</strong><span>ACTIVE DAYS</span></div><div><strong>{report.lateNightShare}%</strong><span>AFTER 10 PM</span></div></div><div className="reportColorCard"><span>THE RECEIPTS</span><p>“{report.question}”</p></div><div className="reportTwoCol"><div><span>YOUR ROAST</span><p>{report.roast}</p></div><div><span>RELIANCE CHECK</span><p>{report.reliance}</p></div></div><div className="reportTips"><span>YOUR 2027 UPGRADE</span><ol>{report.tips.map((tip,i)=><li key={i}>{tip}</li>)}</ol></div><div className="reportActions"><button className="button primaryButton" onClick={()=>void share()}>{copied?<Check size={16}/>:<Share2 size={16}/>} {copied?'Copied!':'Copy your yearbook'} <ArrowUpRight size={15}/></button><button className="textButton" onClick={()=>{setReport(null);setFileName('')}}>Start again</button></div></div>:<><h2 id="modalTitle">{busy?'Finding your plot.':'Let’s see what you got up to.'}</h2>{busy?<div className="analyzing"><div className="spinner"><Sparkles size={19}/></div><p>Counting conversations. Spotting your recurring themes. Finding the plot twists.</p><div className="loadingLine"><i/></div><span>THIS STAYS RIGHT HERE ON YOUR DEVICE</span></div>:<><p className="modalCopy">Choose your ChatGPT conversation export in JSON format. We’ll find the habits, memorable moments, and friendly receipts.</p><div className={`dropZone ${drag?'dragOver':''} ${fileName?'hasFile':''}`} onClick={()=>fileRef.current?.click()} onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);void parseFile(e.dataTransfer.files?.[0])}}><input ref={fileRef} type="file" accept=".json,application/json" onChange={onPick} hidden/><FileJson2 size={24}/>{fileName?<><b>{fileName}</b><small>READY TO READ LOCALLY</small></>:<><b>Drop your conversations here</b><small>OR CLICK TO CHOOSE A JSON FILE</small></>}</div>{error&&<p className="errorText">{error}</p>}<button className="button primaryButton modalMainButton" onClick={()=>fileRef.current?.click()}>Choose your export <ArrowUpRight size={16}/></button><div className="modalBottom"><button className="textButton" onClick={tryDemo}>Just looking? Try a sample yearbook <ArrowRight size={14}/></button><span><LockKeyhole size={11}/> LOCAL PROCESSING</span></div><div className="howTo"><summary>How do I get my ChatGPT export?</summary><p>In ChatGPT: profile menu → Settings → Data Controls → Export data. When the download arrives, unzip it and choose <code>conversations.json</code>.</p></div></>}</>}</motion.div></motion.div>}</AnimatePresence>
  </>;
}
