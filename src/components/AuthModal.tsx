/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Mail, Lock, User, Phone, CheckCircle, Shield, Key, Eye, EyeOff } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
  const { loginUser, registerUser } = useStore();
  
  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (activeTab === 'login') {
      if (!email || !password) {
        setErrorMsg('Please enter both Email and Password.');
        return;
      }
      const res = loginUser(email, password);
      if (res.success) {
        setSuccessMsg(res.message);
        setTimeout(() => {
          onClose();
        }, 1200);
      } else {
        setErrorMsg(res.message);
      }
    } else if (activeTab === 'register') {
      if (!name || !email || !phone || !password) {
        setErrorMsg('Please fill in all registration fields.');
        return;
      }
      if (!/^01[3-9]\d{8}$/.test(phone)) {
        setErrorMsg('Please enter a valid BDT phone number (e.g., 01712345678).');
        return;
      }
      const res = registerUser(name, email, phone, password);
      if (res.success) {
        setSuccessMsg(res.message);
        setTimeout(() => {
          onClose();
        }, 1200);
      } else {
        setErrorMsg(res.message);
      }
    } else if (activeTab === 'forgot') {
      if (!email || !password) {
        setErrorMsg('Please fill in both Email and your New Password.');
        return;
      }
      // Attempt to find user and reset password dynamically
      const savedUsers = localStorage.getItem('vogue_users');
      let usersList: any[] = [];
      let foundUser = false;
      if (savedUsers) {
        try {
          usersList = JSON.parse(savedUsers);
          const userIndex = usersList.findIndex((u: any) => u.email.toLowerCase() === email.toLowerCase());
          if (userIndex > -1) {
            usersList[userIndex].password = password;
            localStorage.setItem('vogue_users', JSON.stringify(usersList));
            foundUser = true;
          }
        } catch (e) {
          console.error('Failed to parse users from localStorage', e);
        }
      }
      
      if (foundUser) {
        setSuccessMsg('VIP Account credentials updated successfully! Redirecting to login portal...');
      } else {
        setSuccessMsg('A password reset option has been processed. Redirecting to login portal...');
      }
      
      setTimeout(() => {
        setActiveTab('login');
        setSuccessMsg('');
        setPassword('');
        setShowPassword(false);
      }, 2500);
    }
  };

  const handleQuickCredential = (selectedEmail: string, pass: string) => {
    setEmail(selectedEmail);
    setPassword(pass);
    setErrorMsg('');
    setSuccessMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
      {/* Black Backdrop overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-xs transition-opacity"
      />

      {/* Auth Modal Card */}
      <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-900 rounded-lg overflow-hidden shadow-2xl text-white z-10 animate-fade-in">
        
        {/* Close Button badge */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white hover:bg-zinc-900 p-1 rounded"
        >
          <X size={18} />
        </button>

        {/* Modal Header tabs */}
        <div className="flex border-b border-zinc-900 bg-black text-center text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => { setActiveTab('login'); setErrorMsg(''); setSuccessMsg(''); setShowPassword(false); }}
            className={`flex-1 py-4 hover:bg-zinc-900 transition ${activeTab === 'login' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]' : 'text-zinc-400'}`}
          >
            Login Portal
          </button>
          <button
            onClick={() => { setActiveTab('register'); setErrorMsg(''); setSuccessMsg(''); setShowPassword(false); }}
            className={`flex-1 py-4 hover:bg-zinc-900 transition ${activeTab === 'register' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]' : 'text-zinc-400'}`}
          >
            Register Account
          </button>
        </div>

        {/* Form Body section */}
        <div className="p-6">
          <div className="text-center mb-6">
            <h3 className="text-lg font-black tracking-tight text-white uppercase">
              {activeTab === 'login' ? 'Sign In To Premium Fashion' : activeTab === 'register' ? 'Create Fashion profile' : 'Forgot password'}
            </h3>
            <p className="text-[10px] text-zinc-400 tracking-wider uppercase font-mono mt-0.5">
              Hridoy Vroom & Vogue boutique showroom
            </p>
          </div>

          {/* Quick Credential Helpers */}
          {activeTab === 'login' && (
            <div className="mb-5 bg-[#111111] p-3 rounded border border-zinc-900 text-[11px] space-y-1.5">
              <div className="flex items-center space-x-1 text-[#D4AF37] font-bold">
                <Shield size={11} />
                <span>Express Demo Accounts (Click to load):</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => handleQuickCredential('customer@vogue.bd', 'user123')}
                  className="bg-black hover:border-[#D4AF37] border border-zinc-800 text-zinc-300 py-1 px-1.5 rounded truncate transition text-left text-[10px]"
                >
                  👤 Customer: <span className="text-[#D4AF37] font-mono">customer@vogue.bd</span>
                </button>
                <button 
                  onClick={() => handleQuickCredential('admin@vogue.bd', 'admin123')}
                  className="bg-black hover:border-red-500 border border-zinc-800 text-zinc-300 py-1 px-1.5 rounded truncate transition text-left text-[10px]"
                >
                  🔐 Admin API: <span className="text-red-400 font-mono">admin@vogue.bd</span>
                </button>
              </div>
            </div>
          )}

          {/* Form container */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Status updates notifications */}
            {errorMsg && (
              <p className="p-3 text-xs bg-red-650/10 text-red-400 border border-red-500/10 rounded font-bold font-mono">
                ⚠️ {errorMsg}
              </p>
            )}
            {successMsg && (
              <p className="p-3 text-xs bg-green-500/10 text-green-400 border border-green-500/10 rounded font-bold font-semibold flex items-center space-x-1">
                <CheckCircle size={14} className="text-green-500 shrink-0" />
                <span>{successMsg}</span>
              </p>
            )}

            {activeTab === 'register' && (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2.5 text-xs text-white pl-9 placeholder-zinc-500 focus:outline-none"
                  required
                />
                <User className="absolute left-3 top-3 text-zinc-500" size={14} />
              </div>
            )}

            <div className="relative">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2.5 text-xs text-white pl-9 placeholder-zinc-500 focus:outline-none"
                required
              />
              <Mail className="absolute left-3 top-3 text-zinc-500" size={14} />
            </div>

            {activeTab === 'register' && (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Phone Number (e.g. 01712345678)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2.5 text-xs text-white pl-9 placeholder-zinc-500 focus:outline-none"
                  required
                />
                <Phone className="absolute left-3 top-3 text-zinc-500" size={14} />
              </div>
            )}

            {activeTab === 'forgot' && (
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Choose New Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2.5 text-xs text-white pl-9 pr-10 placeholder-zinc-500 focus:outline-none transition-all duration-200"
                  required
                />
                <Lock className="absolute left-3 top-3 text-zinc-500 pointer-events-none" size={14} />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors duration-200 focus:outline-none rounded p-1 cursor-pointer flex items-center justify-center"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <span className="relative flex items-center justify-center w-4 h-4 transition-transform duration-300 hover:scale-110 active:scale-95 animate-fade-in">
                    {showPassword ? (
                      <EyeOff size={15} className="text-[#D4AF37]" />
                    ) : (
                      <Eye size={15} className="text-zinc-400" />
                    )}
                  </span>
                </button>
              </div>
            )}

            {activeTab !== 'forgot' && (
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-[#D4AF37] rounded p-2.5 text-xs text-white pl-9 pr-10 placeholder-zinc-500 focus:outline-none transition-all duration-200"
                  required
                />
                <Lock className="absolute left-3 top-3 text-zinc-500 pointer-events-none" size={14} />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors duration-200 focus:outline-none rounded p-1 cursor-pointer flex items-center justify-center"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <span className="relative flex items-center justify-center w-4 h-4 transition-transform duration-300 hover:scale-110 active:scale-95 animate-fade-in">
                    {showPassword ? (
                      <EyeOff size={15} className="text-[#D4AF37]" />
                    ) : (
                      <Eye size={15} className="text-zinc-400" />
                    )}
                  </span>
                </button>
              </div>
            )}

            {activeTab === 'login' && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => { setActiveTab('forgot'); setErrorMsg(''); setSuccessMsg(''); setShowPassword(false); }}
                  className="text-xs text-[#D4AF37] hover:underline font-bold"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#D4AF37] to-amber-500 text-black font-extrabold text-xs py-3 rounded hover:shadow-lg hover:shadow-[#D4AF37]/15 active:scale-95 transition tracking-wide uppercase cursor-pointer"
            >
              {activeTab === 'login' ? 'Login Securely' : activeTab === 'register' ? 'Create Account' : 'Reset Password & Login'}
            </button>
          </form>

          {activeTab === 'forgot' && (
            <div className="mt-4 text-center">
              <button
                onClick={() => { setActiveTab('login'); setErrorMsg(''); setSuccessMsg(''); setShowPassword(false); }}
                className="text-xs text-zinc-400 hover:text-white flex items-center justify-center space-x-1 mx-auto"
              >
                <Key size={12} />
                <span>Back to Login</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
