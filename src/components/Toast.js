// src/components/Toast.js
import { useEffect, useState } from 'react';

let _setToast;

export function showToast(msg, type = '') {
  _setToast && _setToast({ msg, type, id: Date.now() });
}

export default function Toast() {
  const [toast, setToast] = useState(null);
  const [visible, setVisible] = useState(false);

  _setToast = (t) => {
    setToast(t);
    setVisible(true);
    setTimeout(() => setVisible(false), 3000);
  };

  if (!toast) return null;

  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24,
      background: 'var(--bg3)', border: `1px solid ${toast.type === 'error' ? 'var(--red2)' : toast.type === 'success' ? 'var(--green2)' : 'var(--border2)'}`,
      color: 'var(--text)', padding: '12px 18px', borderRadius: 10, fontSize: 13,
      zIndex: 300, transition: 'all 0.3s',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(20px)',
      pointerEvents: visible ? 'auto' : 'none',
    }}>
      {toast.msg}
    </div>
  );
}
