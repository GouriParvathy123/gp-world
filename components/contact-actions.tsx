'use client';
import { useRef, useEffect, useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { profile } from '@/content/portfolio';
export default function ContactActions() {
  const [status,setStatus]=useState(''); const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current);},[]);
  async function copy(){try{await navigator.clipboard.writeText(profile.email);setStatus('Copied to clipboard');}catch{setStatus('Copy unavailable. Select the email address above.');}if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setStatus(''),4000);}
  return <><div className="contact-email"><a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight/></a><button aria-label="Copy email address" onClick={copy}>{status==='Copied to clipboard'?<Check size={20}/>:<Copy size={20}/>}</button></div><p className="copy-status" role="status">{status}</p></>;
}
