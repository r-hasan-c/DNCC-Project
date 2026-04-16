import React, { useState } from 'react';
import {
  User, MapPin, Calendar, CreditCard, RotateCcw, CheckCircle2,
  ShoppingCart, Phone, Hash, AlertCircle, ChevronDown, Bell, LogOut
} from 'lucide-react';
import Navbar from '../components/Navbar';
import CategoryBadge from '../components/CategoryBadge';
import PaymentStatusBadge from '../components/PaymentStatusBadge';
import PaymentModal from '../components/PaymentModal';
import { categoryConfig } from '../data/mockData';

export default function UserPanel({ navigate, carts, selectedCartId, setSelectedCartId, onPayCart, onResetCart }) {
  const [showPayModal, setShowPayModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const cart = carts.find(c => c.id === selectedCartId) || carts[0];
  const config = cart ? categoryConfig[cart.category] : {};

  const handlePaySuccess = () => {
    onPayCart(cart.id);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  if (!cart) return <div className="p-8 text-center">No cart found</div>;

  return (
    <div className="min-h-screen bg-gray-50 page-enter">
      <Navbar navigate={navigate} currentPage="user" />

      {/* Top header bar */}
      <div className="bg-gradient-to-r from-gov-700 to-gov-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-gov-300 text-xs font-body">Logged In — Cart Holder</span>
              </div>
              <h1 className="font-display font-bold text-2xl">My Cart Dashboard</h1>
              <p className="text-gov-300 text-sm font-body mt-0.5">
                {new Date().toLocaleDateString('en-BD', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>

            {/* Cart switcher */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 rounded-xl px-4 py-2.5 text-sm font-semibold font-display transition-colors"
              >
                <ShoppingCart size={15} />
                Switch Cart
                <ChevronDown size={14} />
              </button>
              {showDropdown && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 z-10 overflow-hidden animate-fade-in">
                  {carts.map(c => (
                    <button
                      key={c.id}
                      onClick={() => { setSelectedCartId(c.id); setShowDropdown(false); }}
                      className={`w-full flex items-center justify-between px-4 py-3 text-sm hover:bg-gray-50 transition-colors ${c.id === cart.id ? 'bg-gov-50' : ''}`}
                    >
                      <span className="font-semibold text-gray-800 font-body truncate">{c.cartName}</span>
                      <PaymentStatusBadge paid={c.paid} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success alert */}
        {showSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl px-5 py-4 flex items-center gap-3 animate-bounce-in">
            <CheckCircle2 size={20} className="text-green-600 flex-shrink-0" />
            <div>
              <p className="text-green-800 font-semibold font-display text-sm">Payment Successful!</p>
              <p className="text-green-700 text-xs font-body">Your daily license fee has been paid. Valid until midnight today.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column: Cart Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cart Info Card */}
            <div className="card p-0 overflow-hidden">
              {/* Color accent bar */}
              <div className={`h-1.5 w-full ${config.color}`} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 ${config.light} rounded-2xl flex items-center justify-center text-2xl`}>
                      {config.icon}
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-gray-900 text-xl">{cart.cartName}</h2>
                      <p className="text-gray-500 text-sm font-body">{cart.zone} Zone</p>
                    </div>
                  </div>
                  <CategoryBadge category={cart.category} size="sm" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: User, label: 'Owner', value: cart.ownerName },
                    { icon: Phone, label: 'Phone', value: cart.phone },
                    { icon: Hash, label: 'License No.', value: cart.licenseNo, mono: true },
                    { icon: Calendar, label: 'Registered', value: new Date(cart.registeredDate).toLocaleDateString('en-BD') },
                    { icon: MapPin, label: 'Address', value: cart.location.address, full: true },
                  ].map((item, i) => (
                    <div key={i} className={`${item.full ? 'col-span-2' : ''} flex items-start gap-3`}>
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <item.icon size={14} className="text-gray-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-body">{item.label}</p>
                        <p className={`text-sm font-semibold text-gray-800 ${item.mono ? 'font-mono' : 'font-display'}`}>
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Payment status + action */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-bold text-gray-900">Today's Payment Status</h3>
                <PaymentStatusBadge paid={cart.paid} size="lg" />
              </div>

              {cart.paid ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
                  <CheckCircle2 size={32} className="text-green-500 mx-auto mb-2" />
                  <p className="font-display font-bold text-green-800 text-base">Daily Fee Paid</p>
                  <p className="text-green-700 text-sm font-body mt-1">Valid until 11:59 PM today</p>
                  <div className="mt-4 bg-white rounded-lg px-4 py-2 inline-block border border-green-200">
                    <span className="text-xs text-green-600 font-mono">TXN: DNCC-{cart.id}-TODAY</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                    <AlertCircle size={18} className="text-red-500 flex-shrink-0" />
                    <div>
                      <p className="text-red-800 font-semibold text-sm font-display">Payment Pending</p>
                      <p className="text-red-700 text-xs font-body">Daily fee of ৳150.00 is due. Pay now to avoid penalties.</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowPayModal(true)}
                    className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-gov-600 to-gov-700 hover:from-gov-700 hover:to-gov-800 text-white font-display font-bold py-4 rounded-xl shadow-sm hover:shadow-glow-blue transition-all duration-300 active:scale-95 text-base"
                  >
                    <CreditCard size={20} />
                    Pay Now — ৳150.00
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="card p-6">
              <h3 className="font-display font-bold text-gray-900 mb-4">Quick Summary</h3>
              <div className="space-y-3">
                {[
                  { label: 'Category', value: cart.category, badge: <CategoryBadge category={cart.category} /> },
                  { label: 'Zone', value: cart.zone },
                  { label: 'Fee Amount', value: '৳150.00 / day', highlight: true },
                  { label: 'Status', value: '', badge: <PaymentStatusBadge paid={cart.paid} /> },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm text-gray-500 font-body">{item.label}</span>
                    {item.badge ? item.badge : (
                      <span className={`text-sm font-semibold ${item.highlight ? 'text-gov-700 font-display' : 'text-gray-800 font-body'}`}>
                        {item.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="card p-6">
              <h3 className="font-display font-bold text-gray-900 mb-4">Accepted Payments</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'bKash', color: '#E2136E', text: 'white', emoji: '📱' },
                  { name: 'Nagad', color: '#F26522', text: 'white', emoji: '📲' },
                  { name: 'Visa', color: '#1A1F71', text: 'white', emoji: '💳' },
                  { name: 'Mastercard', color: '#EB001B', text: 'white', emoji: '💳' },
                ].map(m => (
                  <div
                    key={m.name}
                    className="flex items-center gap-2 bg-gray-50 rounded-xl p-3 border border-gray-100"
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                      style={{ backgroundColor: m.color }}
                    >
                      <span className="text-xs font-bold text-white">{m.name[0]}</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-700">{m.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reset Day Button */}
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-2">
                <RotateCcw size={16} className="text-gray-500" />
                <h3 className="font-display font-bold text-gray-900 text-sm">Simulate Day Reset</h3>
              </div>
              <p className="text-xs text-gray-400 font-body mb-4">Reset the payment status to simulate a new day (24-hour cycle).</p>
              <button
                onClick={() => onResetCart(cart.id)}
                className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl transition-all duration-200 text-sm font-display"
              >
                <RotateCcw size={15} />
                Reset Today's Status
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPayModal && (
        <PaymentModal
          cart={cart}
          onClose={() => setShowPayModal(false)}
          onSuccess={handlePaySuccess}
        />
      )}
    </div>
  );
}
