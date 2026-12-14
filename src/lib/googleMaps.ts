// Loads the Google Maps script once. Callers fall back to the embedded office map when it cannot load.
type MapsWindow = Window & { google?: { maps?: any }; gm_authFailure?: () => void; __initShivrajMap?: () => void };

let loading: Promise<any> | null = null;
let authFailed = false;
const authListeners = new Set<() => void>();

/** Runs the callback if Google rejects the key (now or later); returns an unsubscribe function. */
export function onMapsAuthFailure(callback: () => void) {
  if (authFailed) callback();
  authListeners.add(callback);
  return () => { authListeners.delete(callback); };
}

export function loadGoogleMaps(): Promise<any> {
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const w = window as MapsWindow;
    const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
    const channel = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"];
    if (!key) return reject(new Error("Map key is not configured"));
    w.gm_authFailure = () => {
      authFailed = true;
      authListeners.forEach((listener) => listener());
    };
    w.__initShivrajMap = () => (w.google?.maps ? resolve(w.google.maps) : reject(new Error("Map did not initialise")));
    const script = document.createElement("script");
    const params = new URLSearchParams({ key, loading: "async", callback: "__initShivrajMap", language: "en", region: "IN" });
    if (channel) params.set("channel", channel);
    script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
    script.async = true;
    script.onerror = () => reject(new Error("Map script failed to load"));
    document.head.appendChild(script);
  });
  return loading;
}
