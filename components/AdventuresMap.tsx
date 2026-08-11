import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { AdventureKind, AdventurePin } from '../types';
import 'leaflet/dist/leaflet.css';

export const ADVENTURE_PINS: AdventurePin[] = [
  { id: 'china', lat: 39.90, lng: 116.40, caption: 'China', url: '/images/china.jpg', kind: 'travel' },
  { id: 'poland', lat: 52.23, lng: 21.01, caption: 'Poland', url: '/images/poland.jpg', kind: 'travel' },
  { id: 'nz', lat: -45.03, lng: 168.66, caption: 'New Zealand', url: '/images/newzeland.jpg', kind: 'travel' },
  { id: 'malaysia', lat: 3.14, lng: 101.69, caption: 'Malaysia', url: '/images/my.jpg', kind: 'travel' },
  { id: 'genting', lat: 3.42, lng: 101.79, caption: 'Genting', url: '/images/genting.jpeg', kind: 'sport' },
  { id: 'snow', lat: -43.60, lng: 170.14, caption: 'Snow mountain', url: '/images/snowMoutain.jpg', kind: 'sport' },
  { id: 'ranjani', lat: -8.41, lng: 116.47, caption: 'Ranjani', url: '/images/ranjani.jpeg', kind: 'sport' },
  { id: 'kk', lat: 5.98, lng: 116.07, caption: 'Kota Kinabalu', url: '/images/kk.jpeg', kind: 'sport' },
];

type Filter = 'all' | AdventureKind;

interface AdventuresMapProps {
  onOpenLightbox: (index: number) => void;
}

const createPinIcon = (kind: AdventureKind) =>
  L.divIcon({
    className: '',
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -32],
    html: `
      <div style="
        width:28px;height:28px;border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        background:${kind === 'travel' ? '#3dd6c6' : '#f59e0b'};
        border:2px solid #0b0f14;
        box-shadow:0 4px 12px rgba(0,0,0,0.45);
        display:flex;align-items:center;justify-content:center;
      ">
        <span style="
          transform:rotate(45deg);font-size:11px;line-height:1;
          color:#0b0f14;font-weight:700;
        ">${kind === 'travel' ? '✈' : '⛰'}</span>
      </div>
    `,
  });

const FitBounds: React.FC<{ pins: AdventurePin[]; enabled: boolean }> = ({ pins, enabled }) => {
  const map = useMap();

  useEffect(() => {
    if (!enabled || !pins.length) return;
    const bounds = L.latLngBounds(pins.map((p) => [p.lat, p.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 5 });
  }, [map, pins, enabled]);

  return null;
};

const FlyToPin: React.FC<{
  pin: AdventurePin | null;
  requestId: number;
  markerRefs: React.MutableRefObject<Record<string, L.Marker | null>>;
}> = ({ pin, requestId, markerRefs }) => {
  const map = useMap();

  useEffect(() => {
    if (!pin || requestId === 0) return;
    map.flyTo([pin.lat, pin.lng], 6, { duration: 1.15 });
    const open = () => markerRefs.current[pin.id]?.openPopup();
    map.once('moveend', open);
    const fallback = window.setTimeout(open, 1200);
    return () => {
      map.off('moveend', open);
      window.clearTimeout(fallback);
    };
  }, [map, pin, requestId, markerRefs]);

  return null;
};

const AdventuresMap: React.FC<AdventuresMapProps> = ({ onOpenLightbox }) => {
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [flyRequest, setFlyRequest] = useState<{ pin: AdventurePin; id: number } | null>(null);
  const markerRefs = useRef<Record<string, L.Marker | null>>({});
  const flyCount = useRef(0);

  const visiblePins = useMemo(
    () => (filter === 'all' ? ADVENTURE_PINS : ADVENTURE_PINS.filter((p) => p.kind === filter)),
    [filter]
  );

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'travel', label: 'Travel' },
    { id: 'sport', label: 'Sport' },
  ];

  const selectPin = (pin: AdventurePin) => {
    setSelectedId(pin.id);
    flyCount.current += 1;
    setFlyRequest({ pin, id: flyCount.current });
  };

  useEffect(() => {
    if (selectedId && !visiblePins.some((p) => p.id === selectedId)) {
      setSelectedId(null);
    }
  }, [visiblePins, selectedId]);

  useEffect(() => {
    setFlyRequest(null);
  }, [filter]);

  return (
    <div className="mb-14">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-4">
        <p className="text-[var(--muted)] text-sm md:text-base max-w-xl">
          Places I've traveled and climbed — tap a pin or place name.
        </p>
        <div className="flex gap-2 shrink-0">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === f.id
                  ? 'bg-[var(--accent)] text-[var(--bg)]'
                  : 'glass text-[var(--muted)] hover:text-[var(--accent)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-slate-800 shadow-xl h-[420px] md:h-[500px] relative z-0">
        <MapContainer
          center={[20, 100]}
          zoom={3}
          className="h-full w-full"
          scrollWheelZoom
          worldCopyJump
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <FitBounds pins={visiblePins} enabled={!flyRequest} />
          <FlyToPin
            pin={flyRequest?.pin ?? null}
            requestId={flyRequest?.id ?? 0}
            markerRefs={markerRefs}
          />
          {visiblePins.map((pin) => {
            const galleryIndex = ADVENTURE_PINS.findIndex((p) => p.id === pin.id);
            return (
              <Marker
                key={pin.id}
                position={[pin.lat, pin.lng]}
                icon={createPinIcon(pin.kind)}
                ref={(ref) => {
                  markerRefs.current[pin.id] = ref;
                }}
                eventHandlers={{
                  click: () => setSelectedId(pin.id),
                }}
              >
                <Popup>
                  <div className="adventure-popup" style={{ minWidth: 180 }}>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(galleryIndex >= 0 ? galleryIndex : 0)}
                      style={{
                        display: 'block',
                        width: '100%',
                        padding: 0,
                        border: 'none',
                        background: 'transparent',
                        cursor: 'zoom-in',
                      }}
                    >
                      <img
                        src={pin.url}
                        alt={pin.caption}
                        style={{
                          width: '100%',
                          height: 120,
                          objectFit: 'cover',
                          borderRadius: 8,
                          display: 'block',
                        }}
                      />
                    </button>
                    <div style={{ marginTop: 8 }}>
                      <strong style={{ color: '#e8eef4' }}>{pin.caption}</strong>
                      <div style={{ fontSize: 12, color: '#8b9aab', textTransform: 'capitalize', marginTop: 2 }}>
                        {pin.kind}
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 destination-chips">
        {visiblePins.map((pin) => (
          <button
            key={pin.id}
            type="button"
            onClick={() => selectPin(pin)}
            className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors border ${
              selectedId === pin.id
                ? 'bg-[var(--accent)] text-[var(--bg)] border-[var(--accent)]'
                : 'glass text-[var(--muted)] border-transparent hover:text-[var(--accent)] hover:border-[var(--accent)]/30'
            }`}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full mr-2 align-middle"
              style={{ background: pin.kind === 'travel' ? '#3dd6c6' : '#f59e0b' }}
            />
            {pin.caption}
          </button>
        ))}
      </div>

      <style>{`
        .leaflet-container {
          background: #0b0f14;
          font-family: 'Instrument Sans', sans-serif;
        }
        .leaflet-popup-content-wrapper {
          background: #121820;
          color: #e8eef4;
          border-radius: 12px;
          border: 1px solid rgba(61, 214, 198, 0.15);
          box-shadow: 0 12px 40px rgba(0,0,0,0.5);
        }
        .leaflet-popup-tip {
          background: #121820;
        }
        .leaflet-popup-content {
          margin: 10px 12px;
        }
        .leaflet-popup-close-button {
          color: #8b9aab !important;
        }
        .leaflet-control-attribution {
          background: rgba(11, 15, 20, 0.8) !important;
          color: #8b9aab !important;
        }
        .leaflet-control-attribution a {
          color: #3dd6c6 !important;
        }
        .destination-chips {
          scrollbar-width: thin;
          scrollbar-color: rgba(61, 214, 198, 0.35) transparent;
        }
        .destination-chips::-webkit-scrollbar {
          height: 4px;
        }
        .destination-chips::-webkit-scrollbar-thumb {
          background: rgba(61, 214, 198, 0.35);
          border-radius: 999px;
        }
      `}</style>
    </div>
  );
};

export default AdventuresMap;
