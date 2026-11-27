// config.js
const SUPABASE_URL = 'حط_هنا_PROJECT_URL_بتاعك';
const SUPABASE_ANON_KEY = 'حط_هنا_ANON_PUBLIC_KEY_بتاعك';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// حساب المسافة بالمتر (Haversine)
function getDistanceInMeters(lat1, lon1, lat2, lon2) {
  const R = 6371e3;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}
