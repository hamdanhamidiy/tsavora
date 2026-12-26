import React from 'react';
export type Msg = {k: 'day' | 'me' | 'dia'; t: string; h?: string; o?: number; s?: number; v?: number};
const Tick: React.FC<{c: string; w: number}> = ({c, w}) => <svg viewBox="0 0 34 20" width={w} height={w * 0.6} fill="none" stroke={c} strokeWidth={3}><path d="M2 11 L8 17 L20 3" /><path d="M14 15 L16 17 L30 3" /></svg>;
/** Layar chat 390 x 844, desain generik sendiri (bukan tiruan aplikasi tertentu) */
export const Screen: React.FC<{msgs: Msg[]; input?: string; status?: string; clock?: string; caret?: boolean; nama?: string; aksen?: string}> = ({msgs, input, status = 'online', clock = '9:41', caret, nama = 'Dia', aksen = '#0F8F66'}) => (
  <div style={{position: 'relative', width: 390, height: 844, background: 'linear-gradient(180deg,#E9FBF3 0%,#BDEEDB 45%,#7FD9B9 100%)', overflow: 'hidden', fontFamily: 'IT', color: '#10241D'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 118, background: '#fff'}} />
    <div style={{position: 'absolute', left: 34, top: 17, fontSize: 17, fontWeight: 680}}>{clock}</div>
    <div style={{position: 'absolute', right: 26, top: 20, display: 'flex', gap: 6, alignItems: 'center'}}>
      <svg width="18" height="12" viewBox="0 0 18 12" fill="#10241D"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2.5" width="3" height="9.5" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
      <svg width="26" height="13" viewBox="0 0 26 13"><rect x=".5" y=".5" width="22" height="12" rx="3.6" fill="none" stroke="#10241D" opacity=".5" /><rect x="2" y="2" width="16" height="9" rx="2.2" fill="#10241D" /><rect x="24" y="4" width="2" height="5" rx="1" fill="#10241D" opacity=".5" /></svg>
    </div>
    <div style={{position: 'absolute', left: 26, top: 54, width: 50, height: 50, borderRadius: 25, background: 'linear-gradient(140deg,#FFD46A,#E8793B)', display: 'grid', placeItems: 'center', fontWeight: 750, fontSize: 23}}>{nama[0]}</div>
    <div style={{position: 'absolute', left: 90, top: 53, fontSize: 24, fontWeight: 720, letterSpacing: '-.02em'}}>{nama}</div>
    <div style={{position: 'absolute', left: 90, top: 82, fontSize: 15.5, color: '#5E7A70', letterSpacing: '-.01em'}}>{status}</div>
    <div style={{position: 'absolute', left: 18, right: 18, top: 142, display: 'flex', flexDirection: 'column', gap: 15}}>
      {msgs.map((m, i) => m.k === 'day'
        ? <div key={i} style={{alignSelf: 'center', background: 'rgba(255,255,255,.82)', color: '#285448', borderRadius: 14, padding: '7px 17px', fontSize: 18, fontWeight: 640, opacity: m.o ?? 1, transform: `scale(${m.s ?? 1})`}}>{m.t}</div>
        : <div key={i} style={{alignSelf: m.k === 'me' ? 'flex-end' : 'flex-start', maxWidth: 320, background: m.k === 'me' ? aksen : '#fff', color: m.k === 'me' ? '#fff' : '#10241D', borderRadius: m.k === 'me' ? '24px 24px 6px 24px' : '24px 24px 24px 6px', padding: '13px 17px 9px', opacity: m.o ?? 1, transform: `scale(${m.s ?? 1})`, transformOrigin: m.k === 'me' ? '100% 100%' : '0% 100%'}}>
          <div style={{fontSize: 25, lineHeight: 1.2, letterSpacing: '-.02em', fontWeight: 560}}>{m.t}</div>
          <div style={{display: 'flex', gap: 6, justifyContent: 'flex-end', alignItems: 'center', fontSize: 14, opacity: 0.88}}>{m.h}{m.k === 'me' ? <span style={{opacity: m.v ?? 1, display: 'flex'}}><Tick c="#D9FFF0" w={20} /></span> : null}</div>
        </div>)}
    </div>
    <div style={{position: 'absolute', left: 14, right: 72, bottom: 34, height: 52, borderRadius: 26, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 19, color: input ? '#10241D' : '#83A097', letterSpacing: '-.02em', whiteSpace: 'pre', overflow: 'hidden'}}><span style={{marginLeft: input && input.length > 24 ? -(input.length - 24) * 8.6 : 0}}>{input || 'Ketik pesan'}</span>{caret ? <span style={{width: 2, height: 24, background: aksen, marginLeft: 1}} /> : null}</div>
    <div style={{position: 'absolute', right: 14, bottom: 34, width: 52, height: 52, borderRadius: 26, background: aksen, display: 'grid', placeItems: 'center'}}><svg width="22" height="22" viewBox="0 0 22 22" fill="#fff"><path d="M2 3 L20 11 L2 19 L5 11z" /></svg></div>
    <div style={{position: 'absolute', left: 128, width: 134, bottom: 10, height: 5, borderRadius: 3, background: '#10241D', opacity: 0.8}} />
    <div style={{position: 'absolute', left: 133, top: 12, width: 124, height: 34, borderRadius: 18, background: '#000'}} />
  </div>
);
export const Phone: React.FC<{children: React.ReactNode; sheen?: number}> = ({children, sheen = 0}) => (
  <div style={{position: 'relative', width: 414, height: 868, borderRadius: 66, background: 'linear-gradient(135deg,#8D949A 0%,#2A2E31 16%,#0E1011 50%,#33383C 84%,#A9B1B7 100%)'}}>
    <div style={{position: 'absolute', inset: 4, borderRadius: 62, background: '#050606'}} />
    <div style={{position: 'absolute', left: -3, top: 170, width: 4, height: 60, borderRadius: 2, background: '#4a5054'}} /><div style={{position: 'absolute', left: -3, top: 245, width: 4, height: 60, borderRadius: 2, background: '#4a5054'}} /><div style={{position: 'absolute', right: -3, top: 205, width: 4, height: 94, borderRadius: 2, background: '#5a6165'}} />
    <div style={{position: 'absolute', left: 12, top: 12, width: 390, height: 844, borderRadius: 54, overflow: 'hidden'}}>{children}
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(115deg, rgba(255,255,255,0) ${sheen * 100 - 24}%, rgba(255,255,255,.34) ${sheen * 100}%, rgba(255,255,255,0) ${sheen * 100 + 14}%)`}} />
    </div>
  </div>
);
