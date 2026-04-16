import React, { useEffect, useRef } from 'react';
import { categoryConfig } from '../data/mockData';

export default function CartMap({ carts }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const L = window.L;
    if (!L) {
      // Load Leaflet dynamically
      return;
    }

    if (!mapInstanceRef.current) {
      const map = L.map(mapRef.current, {
        center: [23.82, 90.39],
        zoom: 13,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    // Clear old markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    const map = mapInstanceRef.current;
    const L2 = window.L;

    carts.forEach(cart => {
      const catConfig = categoryConfig[cart.category] || {};
      const paidColor = cart.paid ? '#22c55e' : '#ef4444';
      const catColor = catConfig.hex || '#6b7280';

      const svgIcon = `
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="0 0 36 44">
          <defs>
            <filter id="shadow${cart.id}" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="${catColor}60"/>
            </filter>
          </defs>
          <path d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 26 18 26s18-12.5 18-26C36 8.06 27.94 0 18 0z"
            fill="${catColor}" filter="url(#shadow${cart.id})"/>
          <circle cx="18" cy="18" r="11" fill="white" opacity="0.95"/>
          <text x="18" y="22.5" text-anchor="middle" font-size="12" font-family="sans-serif">${catConfig.icon || '📦'}</text>
          <circle cx="28" cy="6" r="6" fill="${paidColor}" stroke="white" stroke-width="2"/>
        </svg>
      `;

      const icon = L2.divIcon({
        html: svgIcon,
        className: '',
        iconSize: [36, 44],
        iconAnchor: [18, 44],
        popupAnchor: [0, -44],
      });

      const marker = L2.marker([cart.location.lat, cart.location.lng], { icon });

      const popupContent = `
        <div style="font-family: 'DM Sans', sans-serif; min-width: 180px;">
          <div style="font-weight: 700; font-size: 14px; color: #1a1f36; margin-bottom: 4px;">${cart.cartName}</div>
          <div style="font-size: 12px; color: #64748b; margin-bottom: 8px;">${cart.ownerName}</div>
          <div style="display:flex; gap:6px; align-items:center;">
            <span style="background:${catColor}20; color:${catColor}; border:1px solid ${catColor}40; border-radius:20px; padding:2px 10px; font-size:11px; font-weight:600;">${cart.category}</span>
            <span style="background:${cart.paid ? '#dcfce7' : '#fee2e2'}; color:${cart.paid ? '#16a34a' : '#dc2626'}; border-radius:20px; padding:2px 10px; font-size:11px; font-weight:600;">${cart.paid ? '✓ Paid' : '✗ Unpaid'}</span>
          </div>
          <div style="font-size:11px; color:#94a3b8; margin-top:6px;">${cart.location.address}</div>
        </div>
      `;

      marker.bindPopup(popupContent, { maxWidth: 240 });
      marker.addTo(map);
      markersRef.current.push(marker);
    });

    return () => {};
  }, [carts]);

  return (
    <div ref={mapRef} style={{ height: '400px', width: '100%', borderRadius: '16px', zIndex: 1 }} />
  );
}
