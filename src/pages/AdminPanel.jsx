import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard, ShoppingCart, CheckCircle2, XCircle,
  Plus, Trash2, Filter, Search, Map, List, TrendingUp,
  RotateCcw, AlertTriangle, Download
} from 'lucide-react';
import Navbar from '../components/Navbar';
import CategoryBadge from '../components/CategoryBadge';
import PaymentStatusBadge from '../components/PaymentStatusBadge';
import AddCartModal from '../components/AddCartModal';
import { zones, categoryConfig } from '../data/mockData';

// Lazy-load map to avoid SSR issues
function MapSection({ carts }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    const L = window.L;
    if (!L || !mapRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapRef.current, {
        center: [23.82, 90.39],
        zoom: 12,
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
      }).addTo(map);
      mapInstanceRef.current = map;
    }

    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    const map = mapInstanceRef.current;

    carts.forEach(cart => {
      const catConfig = categoryConfig[cart.category] || {};
      const paidColor = cart.paid ? '#22c55e' : '#ef4444';
      const catColor = catConfig.hex || '#6b7280';

      const svgIcon = `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 36 44">
          <path d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 26 18 26s18-12.5 18-26C36 8.06 27.94 0 18 0z" fill="${catColor}"/>
          <circle cx="18" cy="18" r="11" fill="white" opacity="0.95"/>
          <text x="18" y="22.5" text-anchor="middle" font-size="12">${catConfig.icon || '📦'}</text>
          <circle cx="28" cy="6" r="6" fill="${paidColor}" stroke="white" stroke-width="2"/>
        </svg>
      `;

      const icon = window.L.divIcon({
        html: svgIcon,
        className: '',
        iconSize: [32, 40],
        iconAnchor: [16, 40],
        popupAnchor: [0, -40],
      });

      const marker = window.L.marker([cart.location.lat, cart.location.lng], { icon });
      marker.bindPopup(`
        <div style="font-family:sans-serif;min-width:160px">
          <b style="font-size:13px">${cart.cartName}</b>
          <div style="font-size:11px;color:#64748b;margin-top:2px">${cart.ownerName}</div>
          <div style="margin-top:6px;display:flex;gap:4px">
            <span style="background:${catColor}20;color:${catColor};border-radius:12px;padding:1px 8px;font-size:10px;font-weight:600">${cart.category}</span>
            <span style="background:${cart.paid ? '#dcfce7' : '#fee2e2'};color:${cart.paid ? '#16a34a' : '#dc2626'};border-radius:12px;padding:1px 8px;font-size:10px;font-weight:600">${cart.paid ? 'Paid' : 'Unpaid'}</span>
          </div>
        </div>
      `);
      marker.addTo(map);
      markersRef.current.push(marker);
    });
  }, [carts]);

  return <div ref={mapRef} style={{ height: '380px', width: '100%', borderRadius: '12px', zIndex: 1 }} />;
}

export default function AdminPanel({ navigate, carts, onRemoveCart, onAddCart, onResetAll }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterZone, setFilterZone] = useState('All Zones');
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [activeView, setActiveView] = useState('table'); // table | map
  const [removingId, setRemovingId] = useState(null);

  const paid = carts.filter(c => c.paid).length;
  const unpaid = carts.filter(c => !c.paid).length;

  const filtered = carts.filter(c => {
    const matchZone = filterZone === 'All Zones' || c.zone === filterZone;
    const matchStatus = filterStatus === 'all' || (filterStatus === 'paid' ? c.paid : !c.paid);
    const matchSearch = c.cartName.toLowerCase().includes(search.toLowerCase()) ||
      c.ownerName.toLowerCase().includes(search.toLowerCase());
    return matchZone && matchStatus && matchSearch;
  });

  const handleRemove = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      onRemoveCart(id);
      setRemovingId(null);
    }, 400);
  };

  const statCards = [
    {
      label: 'Total Carts', value: carts.length,
      icon: ShoppingCart, color: 'text-gov-600', bg: 'bg-gov-50', border: 'border-gov-100',
      desc: 'Registered in system'
    },
    {
      label: 'Paid Today', value: paid,
      icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100',
      desc: `${carts.length ? Math.round(paid / carts.length * 100) : 0}% compliance rate`
    },
    {
      label: 'Unpaid', value: unpaid,
      icon: XCircle, color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100',
      desc: 'Pending collection'
    },
    {
      label: 'Revenue Today', value: `৳${paid * 150}`,
      icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100',
      desc: '@ ৳150 per cart'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 page-enter">
      <Navbar navigate={navigate} currentPage="admin" />

      {/* Header */}
      <div className="bg-gradient-to-r from-gov-800 to-gov-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                <span className="text-gov-300 text-xs font-body">Authority Access — Admin View</span>
              </div>
              <h1 className="font-display font-bold text-2xl flex items-center gap-3">
                <LayoutDashboard size={24} className="text-gov-300" />
                Admin Dashboard
              </h1>
              <p className="text-gov-400 text-sm font-body mt-0.5">DNCC Street Cart Management — Overview</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onResetAll}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-all font-display"
              >
                <RotateCcw size={15} />
                Reset All
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 bg-white text-gov-800 font-bold px-4 py-2.5 rounded-xl text-sm hover:bg-gov-50 transition-all shadow-sm font-display"
              >
                <Plus size={15} />
                Add Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s, i) => (
            <div key={i} className={`card p-5 border ${s.border}`}>
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center`}>
                  <s.icon size={20} className={s.color} />
                </div>
                <span className={`font-display font-extrabold text-2xl ${s.color}`}>{s.value}</span>
              </div>
              <p className="font-display font-semibold text-gray-700 text-sm">{s.label}</p>
              <p className="text-xs text-gray-400 font-body mt-0.5">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Map + Legend */}
        <div className="card p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display font-bold text-gray-900 text-lg flex items-center gap-2">
                <Map size={18} className="text-gov-600" />
                Cart Location Map
              </h2>
              <p className="text-xs text-gray-400 font-body mt-0.5">Live view of all registered carts across DNCC zones</p>
            </div>
            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-body">
              {[
                { label: 'Food', color: 'bg-amber-400' },
                { label: 'Clothes', color: 'bg-blue-500' },
                { label: 'Accessories', color: 'bg-orange-500' },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className={`w-3 h-3 ${l.color} rounded-full`} />
                  <span className="text-gray-600">{l.label}</span>
                </div>
              ))}
              <div className="w-px h-4 bg-gray-200" />
              {[
                { label: 'Paid', color: 'bg-green-500' },
                { label: 'Unpaid', color: 'bg-red-500' },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 ${l.color} rounded-full`} />
                  <span className="text-gray-500">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
          <MapSection carts={carts} />
        </div>

        {/* Cart Table */}
        <div className="card p-6">
          {/* Table Header + Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h2 className="font-display font-bold text-gray-900 text-lg flex items-center gap-2">
              <List size={18} className="text-gov-600" />
              Cart Registry
              <span className="bg-gov-100 text-gov-700 text-xs font-semibold px-2 py-0.5 rounded-full">{filtered.length}</span>
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-5 pb-5 border-b border-gray-100">
            <div className="relative flex-1 min-w-48">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search carts or owners…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-9"
              />
            </div>
            <select
              value={filterZone}
              onChange={e => setFilterZone(e.target.value)}
              className="input-field w-auto"
            >
              {zones.map(z => <option key={z}>{z}</option>)}
            </select>
            <div className="flex rounded-xl border border-gray-200 overflow-hidden">
              {['all', 'paid', 'unpaid'].map(s => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`px-3 py-2 text-xs font-semibold font-display capitalize transition-colors ${
                    filterStatus === s ? 'bg-gov-600 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Cart Name', 'Owner', 'Zone', 'Category', 'Status', 'License No.', 'Actions'].map(h => (
                    <th key={h} className="text-left py-3 px-3 text-xs font-bold text-gray-400 uppercase tracking-wide font-display whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-12 text-center">
                      <AlertTriangle size={28} className="text-gray-300 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm font-body">No carts match your filters</p>
                    </td>
                  </tr>
                )}
                {filtered.map((cart) => (
                  <tr
                    key={cart.id}
                    className={`border-b border-gray-50 hover:bg-gray-50/70 transition-all duration-300 ${
                      removingId === cart.id ? 'opacity-0 scale-95' : 'opacity-100'
                    }`}
                  >
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 ${categoryConfig[cart.category]?.light || 'bg-gray-100'} rounded-lg flex items-center justify-center text-sm flex-shrink-0`}>
                          {categoryConfig[cart.category]?.icon}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800 font-display text-sm">{cart.cartName}</p>
                          <p className="text-xs text-gray-400 font-mono">{cart.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <p className="text-sm text-gray-700 font-body">{cart.ownerName}</p>
                      <p className="text-xs text-gray-400">{cart.phone}</p>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded-lg font-body">{cart.zone}</span>
                    </td>
                    <td className="py-3 px-3">
                      <CategoryBadge category={cart.category} />
                    </td>
                    <td className="py-3 px-3">
                      <PaymentStatusBadge paid={cart.paid} />
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-xs font-mono text-gray-500">{cart.licenseNo}</span>
                    </td>
                    <td className="py-3 px-3">
                      <button
                        onClick={() => handleRemove(cart.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-all active:scale-95 font-display"
                      >
                        <Trash2 size={12} />
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table footer */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 font-body">
              Showing {filtered.length} of {carts.length} carts
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-xs text-gray-400 font-body">{paid} paid</span>
              <div className="w-2 h-2 bg-red-500 rounded-full ml-2" />
              <span className="text-xs text-gray-400 font-body">{unpaid} unpaid</span>
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <AddCartModal onClose={() => setShowAddModal(false)} onAdd={onAddCart} />
      )}
    </div>
  );
}
