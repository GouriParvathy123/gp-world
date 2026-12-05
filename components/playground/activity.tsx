'use client';
import {createContext,useContext,useEffect,useState} from 'react';
export const LabActivity=createContext(true);
export function useDocumentVisible(){const [visible,setVisible]=useState(true);useEffect(()=>{const update=()=>setVisible(!document.hidden);update();document.addEventListener('visibilitychange',update);return()=>document.removeEventListener('visibilitychange',update);},[]);return visible;}
export function useLabActive(){const active=useContext(LabActivity),visible=useDocumentVisible();return active&&visible;}
