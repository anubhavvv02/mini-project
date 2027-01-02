// Talks to the Supabase database functions defined in schema.sql.
const DB = (() => {
  const cfg = window.TURFSLOT_CONFIG || {};
  const url = (cfg.supabaseUrl || '').trim().replace(/\/+$/, '');
  const key = (cfg.supabaseKey || '').trim();
  const enabled = Boolean(url && key);

  // Random ID kept in this browser, so a visitor sees and cancels only their own bookings.
  function deviceToken() {
    const KEY = 'turfslot_device_v1';
    let token = null;
    try { token = localStorage.getItem(KEY); } catch {}
    if (!token) {
      token = '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) =>
        (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16));
      try { localStorage.setItem(KEY, token); } catch {}
    }
    return token;
  }
  const token = enabled ? deviceToken() : null;

  async function rpc(fn, args) {
    const res = await fetch(`${url}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args)
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error((data && data.message) || `Database error (${res.status})`);
    return data;
  }

  return {
    enabled,
    bookedSlots: (from, to) => rpc('get_booked_slots', { p_from: from, p_to: to }),
    myBookings: () => rpc('my_bookings', { p_token: token }),
    createBooking: (b) => rpc('create_booking', {
      p_token: token, p_pitch_id: b.pitchId, p_date: b.dateIso, p_hours: b.hours,
      p_addons: b.addons, p_promo: b.promo, p_name: b.playerName, p_phone: b.playerPhone
    }),
    cancelBooking: (id) => rpc('cancel_booking', { p_token: token, p_id: id })
  };
})();
