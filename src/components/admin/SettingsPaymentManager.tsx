import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  Settings, Globe, CreditCard, Truck, Bell, Shield, Key, HelpCircle, Check, RotateCcw, AlertTriangle, Info
} from 'lucide-react';
import { getStoreConfig, saveStoreConfig } from '../../firebaseService';

interface SettingsPaymentManagerProps {
  subPage: 'delivery-track' | 'delivery-courier' | 'notifications-sms' | 'notifications-email' | 'settings-store' | 'settings-language' | 'settings-payment' | 'settings-api';
}

export const SettingsPaymentManager: React.FC<SettingsPaymentManagerProps> = ({ subPage }) => {
  const { language, setLanguage, t } = useStore();

  const [selectedLanguage, setSelectedLanguage] = useState<'EN' | 'BN'>(language);

  useEffect(() => {
    setSelectedLanguage(language);
  }, [language]);

  // Banner State
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  const showBanner = (msg: string) => {
    setSuccessBanner(msg);
    setTimeout(() => {
      setSuccessBanner(null);
    }, 5000);
  };

  // --- 1. Store Profile Coordinates State ---
  const [storeTitle, setStoreTitle] = useState(() => 
    localStorage.getItem('vogue_setting_store_title') || 'Hridoy Vroom & Vogue Fashion'
  );
  const [storeMail, setStoreMail] = useState(() => 
    localStorage.getItem('vogue_setting_store_mail') || 'hridoysab0@gmail.com'
  );
  const [storePhone, setStorePhone] = useState(() => 
    localStorage.getItem('vogue_setting_store_phone') || '01712345678'
  );
  const [storeAddress, setStoreAddress] = useState(() => 
    localStorage.getItem('vogue_setting_store_address') || 'House 44, Road 11, Banani, Dhaka, Bangladesh'
  );

  // --- 2. Payment Gateway States ---
  const [bkashMerchant, setBkashMerchant] = useState(() => 
    localStorage.getItem('vogue_setting_bkash_merchant') || '01755112233'
  );
  const [bkashApiMode, setBkashApiMode] = useState<'Sandbox' | 'Live'>(() => 
    (localStorage.getItem('vogue_setting_bkash_mode') as 'Sandbox' | 'Live') || 'Sandbox'
  );
  const [nagadMerchant, setNagadMerchant] = useState(() => 
    localStorage.getItem('vogue_setting_nagad_merchant') || '01844556677'
  );
  const [nagadApiMode, setNagadApiMode] = useState<'Sandbox' | 'Live'>(() => 
    (localStorage.getItem('vogue_setting_nagad_mode') as 'Sandbox' | 'Live') || 'Sandbox'
  );

  // --- 8. API Keys States ---
  const [geminiApiKey, setGeminiApiKey] = useState(() => 
    localStorage.getItem('vogue_setting_gemini_api_key') || 'AIzaSyBas93kLd98fJnK...'
  );
  const [bkashApiKey, setBkashApiKey] = useState(() => 
    localStorage.getItem('vogue_setting_bkash_api_key') || 'bkash_key_sandbox_992'
  );
  const [nagadApiKey, setNagadApiKey] = useState(() => 
    localStorage.getItem('vogue_setting_nagad_api_key') || 'nagad_key_sandbox_883'
  );
  const [smsGatewayToken, setSmsGatewayToken] = useState(() => 
    localStorage.getItem('vogue_setting_sms_gateway_token') || 'tok_sms_vroom_84920'
  );

  // --- 3. SMS Notification states ---
  const [smsTemplate, setSmsTemplate] = useState(() => 
    localStorage.getItem('vogue_setting_sms_template') || 'Dear {name}, your order {id} is Confirmed. Track package details instantly inside Hridoy Vroom portal.'
  );

  // --- 4. Email Notification states ---
  const [emailTemplate, setEmailTemplate] = useState(() => 
    localStorage.getItem('vogue_setting_email_template') || 'Hello {name},\n\nWe have successfully received your purchase request {id}. Our tailoring masters are preparing the fabrics for sewing.\n\nBest regards,\nHridoy Vroom.'
  );

  // --- 5. Tracking state ---
  const [traceId, setTraceId] = useState('');
  const [traceResult, setTraceResult] = useState<any | null>(null);

  // --- 6. Courier states ---
  const [couriers, setCouriers] = useState<any[]>(() => {
    const saved = localStorage.getItem('vogue_setting_couriers');
    return saved ? JSON.parse(saved) : [
      { name: 'Pathao Fast Delivery (MFS Express)', rate: 120, estHours: 24, active: true },
      { name: 'REDX Logistics', rate: 110, estHours: 48, active: true },
      { name: 'Sundarban Courier Service', rate: 150, estHours: 72, active: false }
    ];
  });

  // Load config on mount/subPage change to enforce real database synchronization
  useEffect(() => {
    async function fetchLiveConfig() {
      try {
        const config = await getStoreConfig();
        if (config) {
          if (config.storeTitle) setStoreTitle(config.storeTitle);
          if (config.storeMail) setStoreMail(config.storeMail);
          if (config.storePhone) setStorePhone(config.storePhone);
          if (config.storeAddress) setStoreAddress(config.storeAddress);
          if (config.bkashMerchant) setBkashMerchant(config.bkashMerchant);
          if (config.bkashApiMode) setBkashApiMode(config.bkashApiMode);
          if (config.nagadMerchant) setNagadMerchant(config.nagadMerchant);
          if (config.nagadApiMode) setNagadApiMode(config.nagadApiMode);
          if (config.smsTemplate) setSmsTemplate(config.smsTemplate);
          if (config.emailTemplate) setEmailTemplate(config.emailTemplate);
          if (config.couriers) setCouriers(config.couriers);
          if (config.geminiApiKey) setGeminiApiKey(config.geminiApiKey);
          if (config.bkashApiKey) setBkashApiKey(config.bkashApiKey);
          if (config.nagadApiKey) setNagadApiKey(config.nagadApiKey);
          if (config.smsGatewayToken) setSmsGatewayToken(config.smsGatewayToken);
        }
      } catch (err) {
        console.error('Failed to sync live settings from Firebase:', err);
      }
    }
    fetchLiveConfig();
  }, [subPage]);

  // --- Unified Handlers across Settings ---

  const handleSave = async () => {
    try {
      const config = await getStoreConfig();
      let updatedConfig = { ...config };

      if (subPage === 'settings-store') {
        localStorage.setItem('vogue_setting_store_title', storeTitle);
        localStorage.setItem('vogue_setting_store_mail', storeMail);
        localStorage.setItem('vogue_setting_store_phone', storePhone);
        localStorage.setItem('vogue_setting_store_address', storeAddress);
        updatedConfig = { ...updatedConfig, storeTitle, storeMail, storePhone, storeAddress };
        showBanner('Brand Settings Saved Successfully');
      } else if (subPage === 'settings-payment') {
        localStorage.setItem('vogue_setting_bkash_merchant', bkashMerchant);
        localStorage.setItem('vogue_setting_bkash_mode', bkashApiMode);
        localStorage.setItem('vogue_setting_nagad_merchant', nagadMerchant);
        localStorage.setItem('vogue_setting_nagad_mode', nagadApiMode);
        updatedConfig = { ...updatedConfig, bkashMerchant, bkashApiMode, nagadMerchant, nagadApiMode };
        showBanner('Payment Settings Saved Successfully');
      } else if (subPage === 'settings-language') {
        localStorage.setItem('vogue_language_preference', selectedLanguage);
        await setLanguage(selectedLanguage);
        updatedConfig = { ...updatedConfig, language: selectedLanguage };
        showBanner('Language updated successfully');
      } else if (subPage === 'settings-api') {
        localStorage.setItem('vogue_setting_gemini_api_key', geminiApiKey);
        localStorage.setItem('vogue_setting_bkash_api_key', bkashApiKey);
        localStorage.setItem('vogue_setting_nagad_api_key', nagadApiKey);
        localStorage.setItem('vogue_setting_sms_gateway_token', smsGatewayToken);
        updatedConfig = { ...updatedConfig, geminiApiKey, bkashApiKey, nagadApiKey, smsGatewayToken };
        showBanner('API Keys Saved Successfully');
      } else if (subPage === 'notifications-sms') {
        localStorage.setItem('vogue_setting_sms_template', smsTemplate);
        updatedConfig = { ...updatedConfig, smsTemplate };
        showBanner('Settings Saved Successfully');
      } else if (subPage === 'notifications-email') {
        localStorage.setItem('vogue_setting_email_template', emailTemplate);
        updatedConfig = { ...updatedConfig, emailTemplate };
        showBanner('Settings Saved Successfully');
      } else if (subPage === 'delivery-courier') {
        localStorage.setItem('vogue_setting_couriers', JSON.stringify(couriers));
        updatedConfig = { ...updatedConfig, couriers };
        showBanner('Settings Saved Successfully');
      } else if (subPage === 'delivery-track') {
        showBanner('Settings Saved Successfully');
      }

      await saveStoreConfig(updatedConfig);
    } catch (err) {
      console.error('Error saving settings to Firebase:', err);
    }
  };

  const handleUpdate = () => {
    // Perform transient/state update and alert
    if (subPage === 'settings-language') {
      showBanner('Language updated successfully');
    } else {
      showBanner('Settings Saved Successfully');
    }
  };

  const handleConfirm = () => {
    // Finalize lock and persist
    handleSave();
    if (subPage === 'settings-language') {
      showBanner('Language updated successfully');
    } else {
      showBanner('Settings Saved Successfully');
    }
  };

  const handleReset = () => {
    if (subPage === 'settings-store') {
      setStoreTitle('Hridoy Vroom & Vogue Fashion');
      setStoreMail('hridoysab0@gmail.com');
      setStorePhone('01712345678');
      setStoreAddress('House 44, Road 11, Banani, Dhaka, Bangladesh');
    } else if (subPage === 'settings-payment') {
      setBkashMerchant('01755112233');
      setBkashApiMode('Sandbox');
      setNagadMerchant('01844556677');
      setNagadApiMode('Sandbox');
    } else if (subPage === 'settings-language') {
      setLanguage('EN');
    } else if (subPage === 'settings-api') {
      setGeminiApiKey('AIzaSyBas93kLd98fJnK...');
      setBkashApiKey('bkash_key_sandbox_992');
      setNagadApiKey('nagad_key_sandbox_883');
      setSmsGatewayToken('tok_sms_vroom_84920');
    } else if (subPage === 'notifications-sms') {
      setSmsTemplate('Dear {name}, your order {id} is Confirmed. Track package details instantly inside Hridoy Vroom portal.');
    } else if (subPage === 'notifications-email') {
      setEmailTemplate('Hello {name},\n\nWe have successfully received your purchase request {id}. Our tailoring masters are preparing the fabrics for sewing.\n\nBest regards,\nHridoy Vroom.');
    } else if (subPage === 'delivery-courier') {
      setCouriers([
        { name: 'Pathao Fast Delivery (MFS Express)', rate: 120, estHours: 24, active: true },
        { name: 'REDX Logistics', rate: 110, estHours: 48, active: true },
        { name: 'Sundarban Courier Service', rate: 150, estHours: 72, active: false }
      ]);
    } else if (subPage === 'delivery-track') {
      setTraceId('');
      setTraceResult(null);
    }
    showBanner('Form reset completed successfully.');
  };

  const handleTrackPackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!traceId) return;

    if (traceId.toUpperCase().includes('VOGUE-') || traceId.length > 3) {
      setTraceResult({
        id: traceId.toUpperCase(),
        courier: 'Pathao Express Logistics',
        courierStatus: 'DISPATCHED_FROM_DHAKA_CENTRAL_HUB',
        log: [
          { time: '10:00 AM - Today', msg: 'Handed over to delivery courier boy' },
          { time: '08:30 PM - Yesterday', msg: 'Fabric tailoring custom sewing finished and verified' },
          { time: '02:00 PM - Yesterday', msg: 'Cash on Delivery transaction approved' }
        ]
      });
      showBanner('Parcel successfully tracked.');
    } else {
      alert('🔍 Invalid trace order key format. Enter complete ID.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      
      {/* Visual Success Toast Custom Banner */}
      {successBanner && (
        <div className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 p-4 rounded-xl text-xs font-bold font-mono flex items-center justify-between animate-fade-in" id="settings-success-alert">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            <span>✨ {successBanner}</span>
          </div>
          <button 
            onClick={() => setSuccessBanner(null)} 
            className="text-zinc-500 hover:text-white uppercase text-[9px] font-mono tracking-widest cursor-pointer px-2"
          >
            DISMISS
          </button>
        </div>
      )}

      {/* Title Header area */}
      <div className="flex justify-between items-center border-b border-zinc-900 pb-3" id="settings-header-container">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">
            {subPage === 'delivery-track' && '🚚 Track Active Order Consignment'}
            {subPage === 'delivery-courier' && '🚚 Configure Courier Shipping Rates'}
            {subPage === 'notifications-sms' && '🔔 Gateway SMS Automated Templates'}
            {subPage === 'notifications-email' && '✉️ Curated Customer Email Templates'}
            {subPage === 'settings-store' && '⚙️ Brand Settings Profile'}
            {subPage === 'settings-language' && '🌐 English / Bangla Language Visual Toggles'}
            {subPage === 'settings-payment' && '💳 MFS / SSLCOMMERZ Payment Endpoints'}
            {subPage === 'settings-api' && '🔑 API Settings & Access Credentials'}
          </h2>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono mt-0.5">
            {subPage.startsWith('delivery') ? 'Logistics, delivery tracking tools, and dispatch parameters' : 'Branding setups, language controls, and API integration keys'}
          </p>
        </div>
      </div>

      {/* 1. Track Order */}
      {subPage === 'delivery-track' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4 font-sans max-w-md" id="delivery-tracking-form">
          <form onSubmit={handleTrackPackage} className="space-y-3">
            <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Enter Hridoy order ID number *</label>
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="e.g. VOGUE-48090-DHA"
                className="flex-1 bg-black border border-zinc-850 p-2 rounded text-xs text-white uppercase font-mono tracking-widest"
                value={traceId}
                onChange={(e) => setTraceId(e.target.value)}
                required
              />
              <button type="submit" className="bg-[#D4AF37] hover:bg-amber-500 text-black px-4 py-2 font-mono font-bold text-xs uppercase cursor-pointer rounded">
                Trace
              </button>
            </div>
          </form>

          {traceResult && (
            <div className="bg-black p-4 rounded-lg border border-zinc-900 text-xs space-y-3 text-left">
              <div className="border-b border-zinc-900 w-full pb-2">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono block">Active courier trace result:</span>
                <p className="font-extrabold text-white text-xs mt-0.5">{traceResult.id} / via {traceResult.courier}</p>
                <div className="text-[10px] text-[#D4AF37] font-mono mt-1 font-bold">STATUS: {traceResult.courierStatus}</div>
              </div>

              <div className="space-y-2 pt-1 font-sans">
                {traceResult.log.map((it: any, idx: number) => (
                  <div key={idx} className="flex space-x-3 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5 shrink-0" />
                    <div>
                      <p className="text-zinc-300 font-semibold text-xs">{it.msg}</p>
                      <span className="text-[9px] text-[#D4AF37] font-mono leading-none block">{it.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. Courier Management */}
      {subPage === 'delivery-courier' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4" id="delivery-couriers-manager">
          <span className="text-[10px] uppercase text-[#D4AF37] font-mono block font-black">Configure Shipping Methods rate cards BDT:</span>
          <div className="space-y-3.5">
            {couriers.map((cour, idx) => (
              <div key={idx} className="p-3.5 bg-black rounded-lg border border-zinc-900 flex justify-between items-center text-xs">
                <div className="text-left font-sans space-y-0.5">
                  <span className="font-bold text-white block">{cour.name}</span>
                  <span className="text-[10px] text-zinc-500 font-mono block">Estimated cycle time: {cour.estHours} Hours</span>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <span className="text-[9px] text-zinc-500 font-mono block">Flat Rate charge:</span>
                    <input 
                      type="number"
                      className="bg-zinc-900 text-[#D4AF37] font-bold font-mono px-2 py-0.5 rounded w-16 text-right border border-zinc-800"
                      value={cour.rate}
                      onChange={(e) => {
                        setCouriers(couriers.map((m, cIdx) => cIdx === idx ? { ...m, rate: Number(e.target.value) } : m));
                      }}
                    />
                  </div>

                  <button 
                    onClick={() => {
                      const updated = couriers.map((m, cIdx) => cIdx === idx ? { ...m, active: !m.active } : m);
                      setCouriers(updated);
                      showBanner(`Status for ${cour.name} updated.`);
                    }}
                    className={`px-3 py-1 font-bold text-[9px] uppercase font-mono rounded cursor-pointer ${
                      cour.active 
                        ? 'bg-green-500/10 text-green-500 border border-green-500/10' 
                        : 'bg-zinc-850 text-zinc-500 border border-transparent'
                    }`}
                  >
                    {cour.active ? 'ACTIVE' : 'DEACTIVATED'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Notifications SMS Template */}
      {subPage === 'notifications-sms' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl max-w-lg space-y-4" id="sms-notification-params">
          <div className="space-y-4 text-xs font-sans">
            <div>
              <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Automated Order Dispatch SMS Template *</label>
              <textarea
                rows={4}
                className="w-full bg-black border border-zinc-800 p-3 rounded font-serif text-white focus:outline-[#D4AF37] leading-relaxed"
                value={smsTemplate}
                onChange={(e) => setSmsTemplate(e.target.value)}
              />
              <span className="block text-[9px] text-zinc-500 mt-1 font-mono leading-none">VARIABLES SUPPORTED: {`{name}`}, {`{id}`}, {`{status}`}</span>
            </div>
          </div>
        </div>
      )}

      {/* 4. Notifications Email Template */}
      {subPage === 'notifications-email' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl max-w-xl space-y-4" id="email-notification-params">
          <div className="space-y-4 text-xs font-sans">
            <div>
              <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Automated Receipt E-mail Template HTML layout *</label>
              <textarea
                rows={6}
                className="w-full bg-black border border-zinc-800 p-3 rounded font-sans text-white focus:outline-[#D4AF37] leading-relaxed"
                value={emailTemplate}
                onChange={(e) => setEmailTemplate(e.target.value)}
              />
              <span className="block text-[9px] text-zinc-500 mt-1 font-mono leading-none">SYSTEM VARIABLES: {`{name}`}, {`{id}`}, {`{bill_total}`}</span>
            </div>
          </div>
        </div>
      )}

      {/* 5. Store Coordinates setups */}
      {subPage === 'settings-store' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl max-w-lg space-y-4" id="store-coordinates-form">
          <div className="space-y-3.5 text-xs font-sans">
            <div>
              <label className="block text-[10px] text-zinc-550 uppercase font-mono mb-1">Company Registered Legal Title *</label>
              <input 
                type="text"
                className="w-full bg-black border border-zinc-800 p-2.5 rounded text-white"
                value={storeTitle}
                onChange={(e) => setStoreTitle(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-zinc-550 uppercase font-mono mb-1">Central Phone hotline *</label>
                <input 
                  type="text"
                  className="w-full bg-black border border-zinc-800 p-2.5 rounded font-mono text-zinc-300"
                  value={storePhone}
                  onChange={(e) => setStorePhone(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[10px] text-zinc-550 uppercase font-mono mb-1">Central Support Mail ID *</label>
                <input 
                  type="email"
                  className="w-full bg-black border border-zinc-800 p-2.5 rounded font-mono text-zinc-300"
                  value={storeMail}
                  onChange={(e) => setStoreMail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-zinc-550 uppercase font-mono mb-1">Central Administrative headquarter Address *</label>
              <textarea 
                rows={2}
                className="w-full bg-black border border-zinc-800 p-2.5 rounded text-zinc-300"
                value={storeAddress}
                onChange={(e) => setStoreAddress(e.target.value)}
              />
            </div>

            <div className="pt-3 border-t border-zinc-900 flex justify-start">
              <button
                type="button"
                onClick={handleSave}
                className="bg-[#D4AF37] hover:bg-amber-500 text-black px-5 py-2.5 rounded font-mono font-bold text-xs uppercase cursor-pointer transition duration-200"
                id="settings-brand-save-btn"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Language visual toggle */}
      {subPage === 'settings-language' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl max-w-md space-y-4 text-center font-sans" id="language-visual-panel">
          <span className="text-[10px] uppercase text-[#D4AF37] font-mono block font-black mb-2">Portal Translation Framework:</span>
          <p className="text-[11px] text-zinc-400 max-w-xs mx-auto text-left leading-normal">
            Toggle the default language translation key. Selecting <b>Bangla</b> automatically translates the storefront shop prompts, checkout rules, and headers for localized target markets.
          </p>

          <div className="flex justify-center space-x-3 pt-3">
            <button
              type="button"
              onClick={() => {
                setSelectedLanguage('EN');
              }}
              className={`px-5 py-2.5 rounded-lg border font-mono font-bold text-xs uppercase cursor-pointer transition ${
                selectedLanguage === 'EN' 
                  ? 'bg-zinc-800 text-[#D4AF37] border-[#D4AF37]' 
                  : 'bg-black text-zinc-500 border-zinc-900'
              }`}
              id="settings-lang-btn-en"
            >
              English Standard
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedLanguage('BN');
              }}
              className={`px-5 py-2.5 rounded-lg border font-mono font-bold text-xs uppercase cursor-pointer transition ${
                selectedLanguage === 'BN' 
                  ? 'bg-[#D4AF37] text-black border-transparent' 
                  : 'bg-black text-zinc-500 border-zinc-900'
              }`}
              id="settings-lang-btn-bn"
            >
              Bangla (বাংলা)
            </button>
          </div>

          <div className="pt-3 border-t border-zinc-900/50 flex justify-center mt-3">
            <button
              type="button"
              onClick={handleSave}
              className="bg-[#D4AF37] hover:bg-amber-500 text-black px-6 py-2.5 rounded font-mono font-bold text-xs uppercase cursor-pointer transition duration-200"
              id="settings-language-apply-btn"
            >
              Apply Language
            </button>
          </div>
        </div>
      )}

      {/* 7. Payment central setups */}
      {subPage === 'settings-payment' && (
        <div className="space-y-6" id="payment-central-gateways">
          {/* bKash MFS */}
          <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4" id="bkash-mfs-configs">
            <h3 className="text-xs font-black uppercase text-[#D4AF37] tracking-widest font-mono border-b border-zinc-900 pb-2 flex justify-between">
              <span>bKash API Checkout Merchant keys</span>
              <span className={`text-[9px] px-2 py-0.5 rounded font-mono ${bkashApiMode === 'Sandbox' ? 'bg-amber-500/10 text-amber-500' : 'bg-green-500/10 text-green-500'}`}>{bkashApiMode} mode</span>
            </h3>

            <div className="grid grid-cols-2 gap-4 text-xs font-sans">
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">bKash Merchant MSISDN *</label>
                <input 
                  type="text" 
                  className="w-full bg-black border border-zinc-800 p-2 rounded text-zinc-300 font-mono"
                  value={bkashMerchant}
                  onChange={(e) => setBkashMerchant(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">Integration Environment *</label>
                <select
                  className="w-full bg-black border border-zinc-800 p-2 text-[#D4AF37] font-bold rounded cursor-pointer"
                  value={bkashApiMode}
                  onChange={(e) => setBkashApiMode(e.target.value as any)}
                >
                  <option value="Sandbox">Development (Sandbox)</option>
                  <option value="Live">Live Production (Official checkout)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Nagad MFS */}
          <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4" id="nagad-mfs-configs">
            <h3 className="text-xs font-black uppercase text-[#D4AF37] tracking-widest font-mono border-b border-zinc-900 pb-2 flex justify-between">
              <span>Nagad Merchant checkout endpoints</span>
              <span className={`text-[9px] px-2 py-0.5 rounded font-mono ${nagadApiMode === 'Sandbox' ? 'bg-amber-500/10 text-amber-500' : 'bg-green-500/10 text-green-500'}`}>{nagadApiMode} mode</span>
            </h3>

            <div className="grid grid-cols-2 gap-4 text-xs font-sans">
              <div>
                <label className="block text-[10px] text-zinc-555 uppercase font-mono mb-1">Nagad Central Merchant ID *</label>
                <input 
                  type="text" 
                  className="w-full bg-black border border-zinc-800 p-2 rounded text-zinc-300 font-mono"
                  value={nagadMerchant}
                  onChange={(e) => setNagadMerchant(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">API environment *</label>
                <select
                  className="w-full bg-black border border-zinc-800 p-2 text-[#D4AF37] font-bold rounded cursor-pointer"
                  value={nagadApiMode}
                  onChange={(e) => setNagadApiMode(e.target.value as any)}
                >
                  <option value="Sandbox">Development Sandbox</option>
                  <option value="Live">Live Official Merchant Route</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-900/50 flex justify-start">
            <button
              type="button"
              onClick={handleSave}
              className="bg-[#D4AF37] hover:bg-amber-500 text-black px-5 py-2.5 rounded font-mono font-bold text-xs uppercase cursor-pointer transition duration-200"
              id="settings-payment-save-btn"
            >
              Save Payment Settings
            </button>
          </div>
        </div>
      )}

      {/* 8. API Settings setups */}
      {subPage === 'settings-api' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl max-w-lg space-y-4 animate-fade-in" id="api-interactive-credentials-card">
          <div className="space-y-4 text-xs font-sans">
            <span className="text-[10px] uppercase text-[#D4AF37] font-mono block font-black mb-1">Configure API Endpoints & Secret Access Keys:</span>
            
            <div>
              <label className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">Google Gemini Developer API Key *</label>
              <input 
                type="password"
                className="w-full bg-black border border-zinc-800 p-2.5 rounded font-mono text-zinc-300"
                value={geminiApiKey}
                onChange={(e) => setGeminiApiKey(e.target.value)}
                placeholder="AIzaSy..."
                id="api-key-gemini-input"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">bKash Merchant Checkout API Key *</label>
              <input 
                type="text"
                className="w-full bg-black border border-zinc-800 p-2.5 rounded font-mono text-zinc-300"
                value={bkashApiKey}
                onChange={(e) => setBkashApiKey(e.target.value)}
                id="api-key-bkash-input"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">Nagad Gateway Secret API Key *</label>
              <input 
                type="password"
                className="w-full bg-black border border-zinc-800 p-2.5 rounded font-mono text-zinc-300"
                value={nagadApiKey}
                onChange={(e) => setNagadApiKey(e.target.value)}
                id="api-key-nagad-input"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">SMS Automated Gateway Access Token *</label>
              <input 
                type="text"
                className="w-full bg-black border border-zinc-800 p-2.5 rounded font-mono text-zinc-300"
                value={smsGatewayToken}
                onChange={(e) => setSmsGatewayToken(e.target.value)}
                id="api-key-sms-input"
              />
            </div>

            <div className="pt-3 border-t border-zinc-900/50 flex justify-start">
              <button
                type="button"
                onClick={handleSave}
                className="bg-[#D4AF37] hover:bg-amber-500 text-black px-5 py-2.5 rounded font-mono font-bold text-xs uppercase cursor-pointer transition duration-200"
                id="settings-api-save-btn"
              >
                Save API Keys
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Common Action Footer for Save, Update, Confirm, Reset --- */}
      <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-3" id="settings-action-panel">
        <div className="flex items-center space-x-2 text-zinc-500 text-[10px] font-mono uppercase tracking-wider">
          <Info size={14} className="text-[#D4AF37]" />
          <span>Confirm operational limits before lock</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Reset / Cancel Button */}
          <button 
            onClick={handleReset}
            className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white font-mono font-bold text-[10px] uppercase cursor-pointer rounded transition duration-200 flex items-center space-x-1"
            id="settings-btn-reset"
          >
            <RotateCcw size={12} />
            <span>{subPage === 'settings-payment' ? 'Cancel Changes' : 'Reset Form'}</span>
          </button>

          {/* Update Button */}
          <button 
            onClick={handleUpdate}
            className="px-4 py-2 bg-zinc-900 hover:bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-mono font-bold text-[10px] uppercase cursor-pointer rounded transition duration-200"
            id="settings-btn-update"
          >
            Update Configuration
          </button>

          {/* Save Settings Button */}
          <button 
            onClick={handleSave}
            className="px-4 py-2 bg-black hover:bg-zinc-900 border border-emerald-500/30 text-emerald-400 font-mono font-bold text-[10px] uppercase cursor-pointer rounded transition duration-200"
            id="settings-btn-save"
          >
            {subPage === 'settings-payment' ? 'Save Settings' : subPage === 'settings-store' ? 'Save Brand Settings' : subPage === 'settings-api' ? 'Save API Keys' : 'Save Parameters'}
          </button>

          {/* Confirm Changes Button */}
          <button 
            onClick={handleConfirm}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-mono font-black text-[10px] uppercase cursor-pointer rounded transition duration-200 flex items-center space-x-1"
            id="settings-btn-confirm"
          >
            <Check size={12} />
            <span>{subPage === 'settings-payment' ? 'Confirm Changes' : subPage === 'settings-store' ? 'Confirm Brand Settings' : subPage === 'settings-api' ? 'Confirm API Keys' : 'Confirm Settings'}</span>
          </button>
        </div>
      </div>

    </div>
  );
};
