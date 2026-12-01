'use client';

import React, { useEffect, useState } from 'react';
import { AlertTriangle, Fingerprint, Lock, ShieldCheck } from 'lucide-react';
import { LEGAL_DISCLAIMER } from '@/types/app';

interface Props { onUnlock: () => void; }

function randomChallenge(): ArrayBuffer {
  const arr = new Uint8Array(32);
  window.crypto.getRandomValues(arr);
  return arr.buffer;
}

function bufferToBase64(buffer: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

function base64ToBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

export default function BiometricGate({ onUnlock }: Props) {
  const [hasRegisteredKey, setHasRegisteredKey] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setHasRegisteredKey(Boolean(localStorage.getItem('libreflow_passkey_id')));
  }, []);

  const authenticate = async () => {
    if (!acceptedTerms) {
      setError('Veuillez accepter les conditions d’utilisation ci-dessous.');
      return;
    }
    setError('');
    setIsLoading(true);
    if (!window.PublicKeyCredential) {
      setError("WebAuthn n'est pas disponible sur ce contexte. Utilisez HTTPS ou localhost.");
      setIsLoading(false);
      return;
    }

    try {
      const savedCredId = localStorage.getItem('libreflow_passkey_id');
      if (!savedCredId) {
        setStatus('Enregistrement de votre empreinte / FaceID...');
        const userId = crypto.getRandomValues(new Uint8Array(16));
        const credential = await navigator.credentials.create({ publicKey: {
          challenge: randomChallenge(),
          rp: { name: 'FREEK', id: window.location.hostname },
          user: { id: userId, name: 'utilisateur@freek.app', displayName: 'Utilisateur FREEK' },
          pubKeyCredParams: [{ alg: -7, type: 'public-key' }, { alg: -257, type: 'public-key' }],
          authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required' },
          timeout: 60000,
        }});
        if (credential instanceof PublicKeyCredential) {
          localStorage.setItem('libreflow_passkey_id', bufferToBase64(credential.rawId));
          setHasRegisteredKey(true);
          onUnlock();
        }
      } else {
        setStatus('Vérification biométrique en cours...');
        const assertion = await navigator.credentials.get({ publicKey: {
          challenge: randomChallenge(),
          allowCredentials: [{ id: base64ToBuffer(savedCredId), type: 'public-key' }],
          userVerification: 'required',
          timeout: 60000,
        }});
        if (assertion) onUnlock();
      }
    } catch (err) {
      setError(`Échec biométrique (${err instanceof Error ? err.message : 'Authentification annulée'}).`);
    } finally {
      setIsLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-black p-6 text-white">
      <div className="relative z-10 flex items-center justify-between pt-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500 to-cyan-400 font-black text-black">FK</div>
          <span className="text-lg font-bold">FREEK</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs"><Lock className="h-3 w-3 text-emerald-400" /> PWA</span>
      </div>
      <div className="relative z-10 mx-auto flex max-w-sm flex-col items-center text-center">
        <button onClick={authenticate} disabled={isLoading} aria-label="Authentification biométrique" className="group mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-zinc-900 shadow-[0_0_50px_rgba(244,63,94,.25)]"><Fingerprint className="h-14 w-14 text-rose-400" /></button>
        <h1 className="mb-2 text-2xl font-bold">{hasRegisteredKey ? 'Déverrouillage Biométrique' : 'Activer votre Empreinte'}</h1>
        <p className="mb-6 text-sm text-zinc-400">{hasRegisteredKey ? 'Touchez le capteur pour accéder au flux.' : 'Votre clé biométrique reste dans la puce sécurisée de votre appareil.'}</p>
        <button onClick={authenticate} disabled={isLoading} className="w-full rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-cyan-500 px-6 py-4 text-sm font-bold">{isLoading ? status : hasRegisteredKey ? 'Déverrouiller' : 'Configurer mon Empreinte & Entrer'}</button>
        {error && <div className="mt-4 w-full rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-left text-xs text-amber-200"><div className="flex gap-2"><AlertTriangle className="h-4 w-4 shrink-0" /><span>{error}</span></div><button onClick={onUnlock} className="mt-2 rounded-lg bg-white/10 px-3 py-1">Mode Aperçu sans HTTPS</button></div>}
      </div>
      <div className="relative z-10 mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-zinc-950/90 p-4">
        <label className="flex cursor-pointer items-start gap-3 text-xs text-zinc-300"><input type="checkbox" checked={acceptedTerms} onChange={e => setAcceptedTerms(e.target.checked)} className="mt-0.5 accent-rose-500" /><span><ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-emerald-400" />{LEGAL_DISCLAIMER}</span></label>
      </div>
    </div>
  );
}
