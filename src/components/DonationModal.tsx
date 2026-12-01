'use client';

import React, { useState } from 'react';
import { Check, Coins, Copy, ExternalLink, HeartHandshake, X, Zap } from 'lucide-react';
import type { VideoItem } from '@/types/app';

interface Props {
  video: VideoItem;
  onClose: () => void;
  onTipSuccess: (id: string, amount: number) => void;
}

export default function DonationModal({ video, onClose, onTipSuccess }: Props) {
  const [amount, setAmount] = useState(5);
  const [method, setMethod] = useState<'lightning' | 'direct'>('lightning');
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const confirm = () => {
    setSent(true);
    onTipSuccess(video.id, amount);
    setTimeout(onClose, 1500);
  };

  const copy = async () => {
    await navigator.clipboard?.writeText(video.creator.lightningAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center">
      <div className="w-full max-w-md rounded-t-3xl border border-white/10 bg-zinc-950 p-6 text-white">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20"><Coins className="h-5 w-5 text-amber-400" /></div>
            <div><h3 className="font-bold">Soutenir {video.creator.name}</h3><p className="text-xs text-zinc-400">{video.creator.handle}</p></div>
          </div>
          <button onClick={onClose} aria-label="Fermer" className="rounded-full bg-white/10 p-2"><X className="h-4 w-4" /></button>
        </div>
        {sent ? (
          <div className="flex flex-col items-center py-8 text-center">
            <HeartHandshake className="mb-3 h-12 w-12 text-emerald-400" />
            <p className="font-bold">Merci pour votre don de {amount} € !</p>
            <p className="text-xs text-zinc-400">Simulation locale — aucun paiement n’a été vérifié.</p>
          </div>
        ) : (
          <>
            <div className="mb-5 grid grid-cols-4 gap-2">
              {[1, 5, 10, 25].map(value => <button key={value} onClick={() => setAmount(value)} className={`rounded-xl border py-2.5 text-sm font-bold ${amount === value ? 'border-amber-400 bg-amber-400/20 text-amber-300' : 'border-white/10'}`}>{value} €</button>)}
            </div>
            <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-white/5 p-1">
              <button onClick={() => setMethod('lightning')} className={`rounded-xl py-2.5 text-xs ${method === 'lightning' ? 'bg-zinc-800 text-amber-400' : 'text-zinc-400'}`}><Zap className="mr-1 inline h-3.5 w-3.5" />Lightning</button>
              <button onClick={() => setMethod('direct')} className={`rounded-xl py-2.5 text-xs ${method === 'direct' ? 'bg-zinc-800 text-cyan-400' : 'text-zinc-400'}`}><ExternalLink className="mr-1 inline h-3.5 w-3.5" />Lien direct</button>
            </div>
            {method === 'lightning' ? (
              <div className="mb-5 space-y-3 rounded-2xl border border-white/10 p-4">
                <div className="flex items-center justify-between"><span className="truncate text-xs text-amber-300">{video.creator.lightningAddress}</span><button onClick={copy} className="flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-xs">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}{copied ? 'Copié' : 'Copier'}</button></div>
                <a href={`lightning:${video.creator.lightningAddress}`} onClick={confirm} className="flex justify-center rounded-xl bg-amber-500 py-3 text-sm font-bold text-black">Ouvrir mon Wallet</a>
              </div>
            ) : (
              <a href={video.creator.directPayUrl} target="_blank" rel="noreferrer" onClick={confirm} className="mb-5 flex justify-center rounded-xl bg-cyan-600 py-3 text-sm font-bold">Donner en direct</a>
            )}
            <button onClick={confirm} className="w-full rounded-xl border border-white/10 py-2.5 text-xs text-zinc-400">Simuler dans la Preview</button>
          </>
        )}
      </div>
    </div>
  );
}
