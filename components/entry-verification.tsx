"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/logo-mark";
export function EntryVerification(){
 const [open,setOpen]=useState(true);
 const reduced=useReducedMotion();
 useEffect(()=>{const timer=setTimeout(()=>setOpen(false),reduced?100:900);return()=>clearTimeout(timer)},[reduced]);
 return <AnimatePresence>{open&&<motion.div className="edition-entry" initial={false} exit={{opacity:0}} transition={{duration:reduced?0:.45}} aria-label="Willkommen bei Linhard Zejneli"><LogoMark/><span>Linhard Zejneli</span><motion.i initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:reduced?0:.8,ease:[.22,1,.36,1]}}/><button onClick={()=>setOpen(false)}>Überspringen</button></motion.div>}</AnimatePresence>;
}
