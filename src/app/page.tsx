'use client';
import React, { useState } from 'react';
import BiometricGate from '@/components/BiometricGate';
import VideoFeed from '@/components/VideoFeed';

export default function HomePage() {
  const [unlocked,setUnlocked]=useState(false);
  return <main className="min-h-[100dvh] w-full bg-black text-white">{unlocked?<VideoFeed/>:<BiometricGate onUnlock={()=>setUnlocked(true)}/>}</main>;
}
