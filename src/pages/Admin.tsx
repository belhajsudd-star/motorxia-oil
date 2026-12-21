import { useState, useEffect } from 'react';

export default function Admin() {
  const [auth, setAuth] = useState(false);
  const [pass, setPass] = useState('');
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('motorxia_orders');
    if (saved) setOrders(JSON.parse(saved));
    if (sessionStorage.getItem('motorxia_admin') === 'ok') setAuth(true);
  }, []);

  const login = () => {
    if (pass === 'Motorxia2026!') {
      setAuth(true);
      sessionStorage.setItem('motorxia_admin', 'ok');
    } else alert('كلمة السر غالطة');
  };

  if (!auth) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#111', color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ background: '#222', padding: 30, borderRadius: 12, width: 320, textAlign: 'center' }}>
          <h2>Private Access</h2>
          <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="Password" style={{ width: '100%', padding: 12, marginTop: 15, borderRadius: 8, border: 'none' }} />
          <button onClick={login} style={{ width: '100%', padding: 12, marginTop: 12, background: '#f59e0b', border: 'none', borderRadius: 8, fontWeight: 'bold', cursor: 'pointer' }}>دخول</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif', background: '#f5f5f5', minHeight: '100vh' }}>
      <h1>لوحة تحكم MOTORXIA - الطلبات ({orders.length})</h1>
      {orders.length === 0 ? <p>ما كاين حتى طلب دابا.</p> : orders.map((o, i) => (
        <div key={i} style={{ background: '#fff', padding: 15, borderRadius: 10, marginTop: 12 }}>
          <b>{o.name || 'زبون'}</b> - {o.phone || ''}<br />
          {o.product || ''} - {o.total || ''} DH<br />
          <small>{o.date || ''}</small>
        </div>
      ))}
      <br /><a href="/">رجع للموقع</a>
    </div>
  );
}
