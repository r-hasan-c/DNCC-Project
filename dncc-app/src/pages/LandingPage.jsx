import React from 'react';
import {
  ShieldCheck, LayoutDashboard, User, MapPin, CreditCard,
  TrendingUp, CheckCircle2, ArrowRight, Building2, Star
} from 'lucide-react';
import Navbar from '../components/Navbar';

const features = [
  { icon: MapPin, title: 'Live Cart Tracking', desc: 'Real-time location monitoring of all registered street carts across Dhaka North zones.', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: CreditCard, title: 'Digital Payments', desc: 'Instant daily fee collection via bKash, Nagad, Visa, and Mastercard.', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: TrendingUp, title: 'Analytics Dashboard', desc: 'Admin insights on paid/unpaid carts, revenue, and zone-wise summaries.', color: 'text-green-600', bg: 'bg-green-50' },
  { icon: CheckCircle2, title: 'License Management', desc: 'Digital licenses, automated daily resets, and compliance tracking.', color: 'text-purple-600', bg: 'bg-purple-50' },
];

const stats = [
  { value: '2,400+', label: 'Registered Carts' },
  { value: '6 Zones', label: 'City Coverage' },
  { value: '৳1.2M+', label: 'Monthly Revenue' },
  { value: '98%', label: 'Compliance Rate' },
];

export default function LandingPage({ navigate }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gov-950 via-gov-900 to-gov-800 relative overflow-hidden">
      <Navbar navigate={navigate} currentPage="landing" />

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gov-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 bg-gov-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Gov badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 animate-fade-in">
            <Building2 size={14} className="text-gov-300" />
            <span className="text-gov-200 text-xs font-semibold font-body tracking-wide">Dhaka North City Corporation — Official Portal</span>
          </div>
        </div>

        <div className="text-center max-w-4xl mx-auto">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative float">
              <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl flex items-center justify-center border border-white/20 backdrop-blur-sm shadow-2xl">
                <ShieldCheck size={40} className="text-white" />
              </div>
              <div className="absolute -inset-1 bg-white/10 rounded-2xl blur-md -z-10" />
            </div>
          </div>

          <h1 className="font-display font-extrabold text-white leading-tight text-4xl sm:text-5xl lg:text-6xl mb-6 animate-slide-up">
            DNCC Smart Cart
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gov-200 via-blue-300 to-gov-300">
              Management System
            </span>
          </h1>

          <p className="text-gov-200/80 text-lg sm:text-xl font-body leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-in">
            A comprehensive digital platform to register, monitor, and manage street carts across all zones of Dhaka North City Corporation.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
            <button
              onClick={() => navigate('user')}
              className="group flex items-center gap-3 bg-white text-gov-900 font-display font-bold px-8 py-4 rounded-2xl shadow-2xl hover:shadow-glow-blue transition-all duration-300 hover:scale-105 active:scale-95 text-base"
            >
              <div className="w-8 h-8 bg-gov-100 rounded-xl flex items-center justify-center group-hover:bg-gov-200 transition-colors">
                <User size={16} className="text-gov-700" />
              </div>
              Cart Holder Panel
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => navigate('admin')}
              className="group flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/25 text-white font-display font-bold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95 text-base"
            >
              <div className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <LayoutDashboard size={16} className="text-white" />
              </div>
              Admin Dashboard
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Stats section */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 p-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <p className="font-display font-extrabold text-white text-3xl sm:text-4xl">{s.value}</p>
                  <p className="text-gov-300 text-sm font-body mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-white text-3xl mb-3">Platform Features</h2>
            <p className="text-gov-300 font-body">Everything needed to digitalize Dhaka's street cart ecosystem</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white/8 backdrop-blur-sm border border-white/12 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon size={22} className={f.color} />
                </div>
                <h3 className="font-display font-bold text-white text-base mb-2">{f.title}</h3>
                <p className="text-gov-300/80 text-sm font-body leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-8 px-4 text-center">
        <p className="text-gov-400 text-sm font-body">
          © 2024 Dhaka North City Corporation · Smart Cart Digitalization Initiative
        </p>
        <p className="text-gov-500 text-xs mt-1 font-body">Version 1.0 — Demo Build</p>
      </footer>
    </div>
  );
}
