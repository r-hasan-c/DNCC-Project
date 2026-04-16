import React, { useState } from 'react';
import { X, Plus, CheckCircle2 } from 'lucide-react';
import { categories, zones } from '../data/mockData';

export default function AddCartModal({ onClose, onAdd }) {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    cartName: '',
    ownerName: '',
    phone: '',
    category: 'Food',
    zone: 'Gulshan',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.cartName || !form.ownerName) return;
    const newCart = {
      id: 'C' + String(Date.now()).slice(-4),
      ...form,
      location: { lat: 23.79 + Math.random() * 0.08, lng: 90.37 + Math.random() * 0.06, address: `${form.zone}, Dhaka` },
      registeredDate: new Date().toISOString().split('T')[0],
      licenseNo: `DNCC-${form.category[0]}-2024-${String(Date.now()).slice(-3)}`,
      paid: false,
    };
    onAdd(newCart);
    setSaved(true);
    setTimeout(onClose, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-bounce-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="font-display font-bold text-gray-900 text-lg">Register New Cart</h2>
            <p className="text-xs text-gray-400 font-body mt-0.5">Add a street cart to the DNCC system</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition-colors">
            <X size={20} />
          </button>
        </div>

        {saved ? (
          <div className="flex flex-col items-center py-12 gap-4 animate-fade-in px-6">
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center">
              <CheckCircle2 size={36} className="text-green-500" />
            </div>
            <p className="font-display font-bold text-gray-800 text-xl">Cart Registered!</p>
            <p className="text-sm text-gray-500 font-body">"{form.cartName}" has been added to the system.</p>
          </div>
        ) : (
          <div className="px-6 py-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-xs font-semibold text-gray-600 font-display block mb-1.5">Cart Name *</label>
                <input
                  value={form.cartName}
                  onChange={e => set('cartName', e.target.value)}
                  placeholder="e.g. Bismillah Food Corner"
                  className="input-field"
                />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-semibold text-gray-600 font-display block mb-1.5">Owner Name *</label>
                <input
                  value={form.ownerName}
                  onChange={e => set('ownerName', e.target.value)}
                  placeholder="Full Name"
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 font-display block mb-1.5">Phone Number</label>
                <input
                  value={form.phone}
                  onChange={e => set('phone', e.target.value)}
                  placeholder="017XX-XXXXXX"
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 font-display block mb-1.5">Category</label>
                <select
                  value={form.category}
                  onChange={e => set('category', e.target.value)}
                  className="input-field"
                >
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="col-span-2">
                <label className="text-xs font-semibold text-gray-600 font-display block mb-1.5">Zone</label>
                <select
                  value={form.zone}
                  onChange={e => set('zone', e.target.value)}
                  className="input-field"
                >
                  {zones.slice(1).map(z => <option key={z}>{z}</option>)}
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
              <button
                onClick={handleSubmit}
                disabled={!form.cartName || !form.ownerName}
                className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Plus size={16} />
                Register Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
