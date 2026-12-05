'use client';
import {createContext,useContext} from 'react';
import type {AppName} from '@/content/os';
export const OSActions=createContext<{launch:(name:AppName,target?:string)=>void;restart:()=>void;resetWindows:()=>void}|null>(null);
export function useOSActions(){const value=useContext(OSActions);if(!value)throw Error('OS actions unavailable');return value;}
