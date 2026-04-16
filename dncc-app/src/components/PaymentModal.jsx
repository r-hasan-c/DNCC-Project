import React, { useState } from 'react';
import { X, CheckCircle2, Loader2, Lock, CreditCard } from 'lucide-react';

const paymentMethods = [
  {
    id: 'bkash',
    name: 'bKash',
    type: 'mobile',
    color: '#E2136E',
    lightColor: '#fdf2f8',
    borderColor: '#f9a8d4',
    logo: (
      <svg viewBox="0 0 80 30" className="h-7 w-auto">
        <rect width="80" height="30" rx="4" fill="#E2136E"/>
        <text x="8" y="21" fontFamily="Arial" fontWeight="bold" fontSize="14" fill="white">bKash</text>
      </svg>
    ),
  },
  {
    id: 'nagad',
    name: 'Nagad',
    type: 'mobile',
    color: '#F26522',
    lightColor: '#fff7ed',
    borderColor: '#fed7aa',
    logo: (
      <svg viewBox="0 0 80 30" className="h-7 w-auto">
        <rect width="80" height="30" rx="4" fill="#F26522"/>
        <text x="10" y="21" fontFamily="Arial" fontWeight="bold" fontSize="14" fill="white">Nagad</text>
      </svg>
    ),
  },
  {
    id: 'visa',
    name: 'Visa',
    type: 'card',
    color: '#1A1F71',
    lightColor: '#eff6ff',
    borderColor: '#bfdbfe',
    logo: (
      <svg viewBox="0 0 80 30" className="h-7 w-auto">
        <rect width="80" height="30" rx="4" fill="#1A1F71"/>
        <text x="15" y="22" fontFamily="Arial" fontWeight="bold" fontSize="18" fontStyle="italic" fill="white">VISA</text>
      </svg>
    ),
  },
  {
    id: 'mastercard',
    name: 'Mastercard',
    type: 'card',
    color: '#EB001B',
    lightColor: '#fff1f2',
    borderColor: '#fecaca',
    logo: (
      <svg viewBox="0 0 80 30" className="h-7 w-auto">
        <rect width="80" height="30" rx="4" fill="white" stroke="#e5e7eb" strokeWidth="1"/>
        <circle cx="28" cy="15" r="11" fill="#EB001B"/>
        <circle cx="52" cy="15" r="11" fill="#F79E1B"/>
        <path d="M40 6.8a11 11 0 0 1 0 16.4A11 11 0 0 1 40 6.8z" fill="#FF5F00"/>
      </svg>
    ),
  },
];

export default function PaymentModal({ cart, onClose, onSuccess }) {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [step, setStep] = useState('select'); // select | confirm | processing | success
  const [pin, setPin] = useState('');

  const amount = 150; // BDT

  const handlePay = () => {
    if (!selectedMethod) return;
    setStep('confirm');
  };

  const handleConfirm = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1800);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-bounce-in overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-gov-700 to-gov-900 px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gov-200 text-xs font-body mb-0.5">Daily License Fee</p>
              <h2 className="text-white font-display font-bold text-xl">৳ {amount}.00 BDT</h2>
            </div>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
            <Lock size={12} className="text-white/60" />
            <p className="text-white/80 text-xs font-body">{cart.cartName} — {cart.licenseNo}</p>
          </div>
        </div>

        <div className="p-6">
          {/* Step: Select payment method */}
          {step === 'select' && (
            <div className="animate-fade-in">
              <p className="text-sm font-semibold text-gray-700 font-display mb-4">Select Payment Method</p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {paymentMethods.map(method => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                      selectedMethod?.id === method.id
                        ? 'border-gov-500 bg-gov-50 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
                    }`}
                  >
                    {method.logo}
                    <span className="text-xs font-semibold text-gray-600">{method.name}</span>
                    {selectedMethod?.id === method.id && (
                      <div className="w-4 h-4 bg-gov-600 rounded-full flex items-center justify-center">
                        <CheckCircle2 size={11} className="text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <button
                onClick={handlePay}
                disabled={!selectedMethod}
                className="w-full btn-primary py-3 text-center disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue to Pay ৳{amount}
              </button>
            </div>
          )}

          {/* Step: Confirm */}
          {step === 'confirm' && (
            <div className="animate-fade-in">
              <div className="bg-gray-50 rounded-xl p-4 mb-5 space-y-2.5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-body">Cart</span>
                  <span className="font-semibold text-gray-800">{cart.cartName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-body">Method</span>
                  <span className="font-semibold text-gray-800">{selectedMethod.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-body">Date</span>
                  <span className="font-semibold text-gray-800">{new Date().toLocaleDateString('en-BD')}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between">
                  <span className="text-gray-600 font-semibold font-body">Total</span>
                  <span className="font-bold text-gov-700 font-display text-lg">৳{amount}.00</span>
                </div>
              </div>

              {(selectedMethod.type === 'mobile') && (
                <div className="mb-4">
                  <label className="text-xs font-semibold text-gray-600 font-display block mb-2">
                    Enter {selectedMethod.name} PIN (demo: any 4 digits)
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    value={pin}
                    onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="• • • •"
                    className="input-field text-center text-xl tracking-widest"
                  />
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setStep('select')}
                  className="btn-secondary flex-1"
                >
                  Back
                </button>
                <button
                  onClick={handleConfirm}
                  className="btn-primary flex-1"
                >
                  Confirm Payment
                </button>
              </div>
            </div>
          )}

          {/* Step: Processing */}
          {step === 'processing' && (
            <div className="animate-fade-in flex flex-col items-center py-8 gap-4">
              <div className="w-16 h-16 bg-gov-50 rounded-2xl flex items-center justify-center">
                <Loader2 size={32} className="text-gov-600 animate-spin" />
              </div>
              <div className="text-center">
                <p className="font-display font-bold text-gray-800 text-lg">Processing Payment</p>
                <p className="text-sm text-gray-500 font-body mt-1">Please wait, verifying your {selectedMethod.name} transaction…</p>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden mt-2">
                <div className="h-full bg-gov-600 rounded-full animate-pulse w-3/4" />
              </div>
            </div>
          )}

          {/* Step: Success */}
          {step === 'success' && (
            <div className="animate-fade-in flex flex-col items-center py-8 gap-4 success-flash rounded-xl">
              <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center relative">
                <CheckCircle2 size={36} className="text-green-500" />
                <div className="absolute inset-0 rounded-2xl bg-green-400/20 animate-ping" />
              </div>
              <div className="text-center">
                <p className="font-display font-bold text-gray-800 text-xl">Payment Successful!</p>
                <p className="text-sm text-gray-500 font-body mt-1">৳{amount}.00 paid via {selectedMethod.name}</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl px-6 py-3 text-center">
                <p className="text-xs text-green-700 font-mono">TXN: DNCC-{Date.now().toString().slice(-8)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
