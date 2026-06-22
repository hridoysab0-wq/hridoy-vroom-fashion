import React, { useState, useEffect } from 'react';
import { Percent, Flame, Send, Ticket, Mail, Plus, Trash2, Edit2, Play, Layout } from 'lucide-react';

interface MarketingManagerProps {
  subPage: 'coupons-create' | 'coupons-edit' | 'coupons-delete' | 'marketing-campaigns' | 'marketing-sms' | 'marketing-email';
}

export const MarketingManager: React.FC<MarketingManagerProps> = ({ subPage }) => {
  // Coupons database state
  const [coupons, setCoupons] = useState<any[]>(() => {
    const saved = localStorage.getItem('vogue_coupons_list');
    return saved ? JSON.parse(saved) : [
      { id: 'cp-1', code: 'HRIDOYVOGUE', type: 'Flat', discount: 250, desc: 'Special Founder Launch promo code', active: true, limit: 120 },
      { id: 'cp-2', code: 'EID500', type: 'Flat', discount: 500, desc: 'Festival premium shopping voucher pool', active: true, limit: 100 },
      { id: 'cp-3', code: 'DENIM10', type: 'Percentage', discount: 10, desc: 'Discount on jeans styles', active: true, limit: 200 }
    ];
  });

  // Campaigns state
  const [campaigns, setCampaigns] = useState<any[]>(() => {
    const saved = localStorage.getItem('vogue_campaigns_list');
    return saved ? JSON.parse(saved) : [
      { id: 'camp-1', title: 'Eid-Ul-Azha Premium Fit Showcase', status: 'Active', banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800', budget: 150000, clicks: 1840 },
      { id: 'camp-2', title: 'Monsoon Cool Breezes Drop Shoulder Denim', status: 'Paused', banner: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=800', budget: 75000, clicks: 920 }
    ];
  });

  useEffect(() => {
    localStorage.setItem('vogue_coupons_list', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('vogue_campaigns_list', JSON.stringify(campaigns));
  }, [campaigns]);

  // Coupon state fields
  const [ccode, setCcode] = useState('');
  const [ctype, setCtype] = useState<'Flat' | 'Percentage'>('Flat');
  const [cdiscount, setCdiscount] = useState(200);
  const [cdesc, setCdesc] = useState('');
  const [climit, setClimit] = useState(100);

  // Selected for edit view
  const [editingCoupon, setEditingCoupon] = useState<any | null>(null);

  // SMS states
  const [smsBody, setSmsBody] = useState('Hridoy Vroom & Vogue Fashion: Super Flash Sale has launched! Use code HRIDOYVOGUE to grab ৳250 flat discount. Delivery all over BD!');
  const [smsLogs, setSmsLogs] = useState<string[]>([]);

  // Email states
  const [mailSub, setMailSub] = useState('🍂 Autumn Luxury Drop - Handcrafted Heavyweights are Now Online!');
  const [mailBody, setMailBody] = useState('Dear Valued shopper,\n\nOur exclusive Autumn drop shoulder heavyweight fabrics and premium shirts collections are officially online. Experience Swiss/Modern tailored fits designed specifically for Bangladeshi fashion enthusiasts.\n\nEnjoy free shipping using voucher EID500.\n\nWarm regards,\nMd. Hridoy, Founder');
  const [mailLogs, setMailLogs] = useState<string[]>([]);

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ccode) return;

    const newCp = {
      id: `cp-${Date.now()}`,
      code: ccode.toUpperCase().replace(/\s+/g, ''),
      type: ctype,
      discount: Number(cdiscount),
      desc: cdesc || 'Custom discount voucher',
      active: true,
      limit: Number(climit)
    };

    setCoupons([...coupons, newCp]);
    setCcode('');
    setCdesc('');
    alert('🎟️ Unique Voucher successfully created!');
  };

  const handleEditCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCoupon) return;

    setCoupons(coupons.map(cp => cp.id === editingCoupon.id ? { 
      ...cp, 
      code: ccode.toUpperCase().replace(/\s+/g, ''),
      type: ctype,
      discount: Number(cdiscount),
      desc: cdesc,
      limit: Number(climit)
    } : cp));

    setEditingCoupon(null);
    setCcode('');
    setCdesc('');
    alert('✏️ Voucher definitions updated!');
  };

  const handleDeleteCoupon = (id: string) => {
    if (confirm('Trash coupon code? Active checkouts with this code will immediately fail.')) {
      setCoupons(coupons.filter(cp => cp.id !== id));
      alert('🎟️ Voucher code discontinued.');
    }
  };

  const handleSmsBlast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsBody) return;

    const timestamp = new Date().toLocaleTimeString();
    setSmsLogs([`[${timestamp}] 🚀 Bulk blast successfully routed to 2,840 active shoppers numbers in Dhaka, CTG & Sylhet. Status: DISPATCHING`, ...smsLogs]);
    alert('📱 SMS blast sent to router interface!');
  };

  const handleEmailBlast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mailSub || !mailBody) return;

    const timestamp = new Date().toLocaleTimeString();
    setMailLogs([`[${timestamp}] 📧 HTML Newsletter blasted to 4,920 subscribed shopper vaults. Delivery status: 99.8% inbox rate.`, ...mailLogs]);
    alert('📧 Email bulletin newsletter dispatch completed!');
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      <div className="flex justify-between items-center border-b border-zinc-900 pb-3" id="marketing-header-row">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">
            {subPage === 'coupons-create' && '🎟️ Create Voucher Campaigns'}
            {subPage === 'coupons-edit' && '✏️ Adjust Vouchers parameters'}
            {subPage === 'coupons-delete' && '🗑️ Scrap Promo Voucher codes'}
            {subPage === 'marketing-campaigns' && '📢 Seasonal Campaign Managers'}
            {subPage === 'marketing-sms' && '📱 Bulk SMS Broadcaster Console'}
            {subPage === 'marketing-email' && '📧 Corporate Newsletter Bulletins'}
          </h2>
          <p className="text-[10px] text-zinc-550 uppercase tracking-widest font-mono mt-0.5">
            {subPage.startsWith('coupons') ? 'Manage loyalty vouchers, flash sale coupon algorithms, and check out discount incentives' : 'Configure marketing blasts, SMS gates, and curated autumn/eid campaigns'}
          </p>
        </div>
      </div>

      {/* 1. Create Coupon */}
      {subPage === 'coupons-create' && (
        <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl shadow-lg max-w-xl" id="create-coupons-view">
          <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Voucher ID Code *</label>
                <input 
                  type="text"
                  placeholder="e.g. HRIDOY300"
                  className="w-full bg-black border border-zinc-850 p-2.5 rounded text-white font-mono font-bold uppercase focus:border-[#D4AF37]"
                  value={ccode}
                  onChange={(e) => setCcode(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Deduction Method *</label>
                <select
                  className="w-full bg-black border border-zinc-850 p-2.5 rounded text-white cursor-pointer"
                  value={ctype}
                  onChange={(e) => setCtype(e.target.value as any)}
                >
                  <option value="Flat">Flat Deduction (BDT ৳)</option>
                  <option value="Percentage">Percentage ( % )</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Deduction Value *</label>
                <input 
                  type="number"
                  className="w-full bg-black border border-zinc-850 p-2.5 rounded text-[#D4AF37] font-mono font-bold"
                  value={cdiscount}
                  onChange={(e) => setCdiscount(Number(e.target.value))}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Max Redemption Limit *</label>
                <input 
                  type="number"
                  className="w-full bg-black border border-zinc-850 p-2.5 rounded text-white font-mono"
                  value={climit}
                  onChange={(e) => setClimit(Number(e.target.value))}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Promo explanation details *</label>
              <input 
                type="text"
                placeholder="Discounts on Dhaka heavyweight premium swiss shirts..."
                className="w-full bg-black border border-zinc-850 p-2.5 rounded text-white"
                value={cdesc}
                onChange={(e) => setCdesc(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="w-full bg-[#D4AF37] hover:bg-amber-500 text-black py-3 rounded-lg font-black uppercase text-xs">
              🎟️ Issue Loyalty Coupon Voucher
            </button>
          </form>
        </div>
      )}

      {/* 2. Edit Coupon */}
      {subPage === 'coupons-edit' && (
        <div className="space-y-4" id="edit-coupons-view">
          {!editingCoupon ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {coupons.map(cp => (
                <div 
                  key={cp.id}
                  onClick={() => {
                    setEditingCoupon(cp);
                    setCcode(cp.code);
                    setCtype(cp.type);
                    setCdiscount(cp.discount);
                    setCdesc(cp.desc);
                    setClimit(cp.limit);
                  }}
                  className="p-4 bg-[#111111] hover:bg-zinc-950 border border-zinc-900 hover:border-[#D4AF37]/50 rounded-lg cursor-pointer transition flex justify-between items-center"
                >
                  <div>
                    <span className="font-mono font-extrabold text-[#D4AF37] text-sm block">{cp.code}</span>
                    <span className="text-[10px] text-zinc-500 block">{cp.desc}</span>
                  </div>
                  <span className="text-[10px] text-zinc-350 font-mono font-bold">৳{cp.discount} Off</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl max-w-xl relative" id="edit-coupon-form-container">
              <button onClick={() => setEditingCoupon(null)} className="absolute top-4 right-4 text-zinc-500 hover:text-white bg-black p-1 rounded">
                Back
              </button>
              <form onSubmit={handleEditCouponSubmit} className="space-y-4 text-xs font-sans">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-mono text-[#D4AF37]">Modifying Code:</span>
                  <p className="text-sm font-black text-white">{editingCoupon.code}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Adjust Voucher Check *</label>
                    <input 
                      type="text"
                      className="w-full bg-black border border-zinc-850 p-2 rounded text-white uppercase font-mono"
                      value={ccode}
                      onChange={(e) => setCcode(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Coupon Type *</label>
                    <select
                      className="w-full bg-black border border-zinc-850 p-2 rounded text-white"
                      value={ctype}
                      onChange={(e) => setCtype(e.target.value as any)}
                    >
                      <option value="Flat">Flat Deduction (৳)</option>
                      <option value="Percentage">Percentage (%)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Amount Value *</label>
                    <input 
                      type="number"
                      className="w-full bg-black border border-zinc-850 p-2 rounded font-mono text-[#D4AF37] font-extrabold"
                      value={cdiscount}
                      onChange={(e) => setCdiscount(Number(e.target.value))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Limit Threshold *</label>
                    <input 
                      type="number"
                      className="w-full bg-black border border-zinc-850 p-2 rounded font-mono"
                      value={climit}
                      onChange={(e) => setClimit(Number(e.target.value))}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-500 uppercase font-mono mb-1">Adjust description *</label>
                  <input type="text" className="w-full bg-black border border-zinc-850 p-2.5 rounded text-zinc-300" value={cdesc} onChange={(e) => setCdesc(e.target.value)} />
                </div>

                <button type="submit" className="w-full bg-[#D4AF37] hover:bg-amber-500 text-black py-2.5 rounded text-xs uppercase font-black">
                  Save Changes
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* 3. Delete Coupon */}
      {subPage === 'coupons-delete' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4" id="delete-coupons-view">
          <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-mono font-black block">Active Promotion Vouchers Directory:</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {coupons.map(cp => (
              <div key={cp.id} className="p-3 bg-black rounded-lg border border-zinc-900 flex justify-between items-center text-xs">
                <div>
                  <span className="font-extrabold font-mono text-zinc-100 block">{cp.code}</span>
                  <span className="text-[10px] text-zinc-500 leading-none">{cp.desc}</span>
                </div>
                <button 
                  onClick={() => handleDeleteCoupon(cp.id)}
                  className="bg-red-500/10 hover:bg-red-505 text-red-500 hover:text-white p-2.5 rounded-lg border border-red-505/10 transition cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Campaigns Manager */}
      {subPage === 'marketing-campaigns' && (
        <div className="space-y-6" id="campaigns-manager-view">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {campaigns.map(camp => (
              <div key={camp.id} className="bg-zinc-950 border border-zinc-905 rounded-xl overflow-hidden flex flex-col justify-between">
                <img src={camp.banner} alt={camp.title} className="w-full h-32 object-cover opacity-60 hover:opacity-100 transition duration-300" />
                <div className="p-4 space-y-3">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-extrabold text-[#D4AF37] text-xs uppercase">{camp.title}</h3>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${camp.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-zinc-800 text-zinc-400'}`}>{camp.status}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-zinc-450 border-t border-zinc-900 pt-2.5">
                    <div>
                      <span>Campaign Budget BDT:</span>
                      <p className="font-bold text-white text-xs">৳{camp.budget.toLocaleString()}</p>
                    </div>
                    <div>
                      <span>Dispatched Clicks:</span>
                      <p className="font-bold text-[#D4AF37] text-xs">{camp.clicks} visitors</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. SMS Marketing */}
      {subPage === 'marketing-sms' && (
        <div className="bg-zinc-950 border border-zinc-910 p-5 rounded-xl space-y-4" id="sms-marketing-card">
          <form onSubmit={handleSmsBlast} className="space-y-4 text-xs font-sans max-w-lg">
            <div>
              <label className="block text-[10px] uppercase font-mono text-zinc-550 mb-1">Gateway SMS Text Body copywriting *</label>
              <textarea
                rows={3}
                className="w-full bg-black border border-zinc-850 p-3 rounded font-sans text-white focus:outline-none focus:border-[#D4AF37] text-[11px] leading-relaxed"
                value={smsBody}
                onChange={(e) => setSmsBody(e.target.value)}
                maxLength={160}
              />
              <div className="flex justify-between text-[9px] font-mono text-zinc-500 mt-1">
                <span>CHARACTER LIMIT: {smsBody.length} / 160 characters</span>
                <span className="text-[#D4AF37] font-bold">1 standard SMS credit charge</span>
              </div>
            </div>

            <button type="submit" className="bg-[#D4AF37] hover:bg-amber-500 text-black py-2.5 px-6 rounded-lg uppercase font-mono font-black text-[11px] flex items-center space-x-1.5 cursor-pointer">
              <Send size={12} />
              <span>Broadcast bulk SMS to Vault</span>
            </button>
          </form>

          {/* SMS logs */}
          <div className="space-y-1.5 border-t border-zinc-900 pt-4 font-mono text-[10px]">
            <span className="block text-[9px] uppercase tracking-wider text-zinc-500">Dispatch logs timeline:</span>
            <div className="space-y-1 max-h-36 overflow-y-auto">
              {smsLogs.map((log, index) => (
                <p key={index} className="text-zinc-400 text-left bg-black p-2 rounded border border-zinc-950">{log}</p>
              ))}
              {smsLogs.length === 0 && (
                <p className="text-zinc-600 italic">No marketing broadcasts initiated in current session.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. Email Marketing */}
      {subPage === 'marketing-email' && (
        <div className="bg-zinc-950 border border-zinc-910 p-5 rounded-xl space-y-4" id="email-marketing-card">
          <form onSubmit={handleEmailBlast} className="space-y-4 text-xs font-sans max-w-xl">
            <div>
              <label className="block text-[10px] uppercase font-mono text-zinc-550 mb-1">Newsletter Subject Line *</label>
              <input
                type="text"
                className="w-full bg-black border border-zinc-850 p-2.5 rounded font-sans text-white text-xs"
                value={mailSub}
                onChange={(e) => setMailSub(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono text-zinc-550 mb-1">Curated HTML Body copywriting *</label>
              <textarea
                rows={5}
                className="w-full bg-black border border-zinc-850 p-3 rounded font-sans text-white focus:outline-none focus:border-[#D4AF37] text-[11px] leading-relaxed"
                value={mailBody}
                onChange={(e) => setMailBody(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="bg-[#D4AF37] hover:bg-amber-500 text-black py-2.5 px-6 rounded-lg uppercase font-mono font-black text-[11px] flex items-center space-x-1.5 cursor-pointer">
              <Mail size={12} />
              <span>Blast Premium E-mail bulletin</span>
            </button>
          </form>

          {/* Email logs */}
          <div className="space-y-1.5 border-t border-zinc-900 pt-4 font-mono text-[10px]">
            <span className="block text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Email Dispatch logs:</span>
            <div className="space-y-1 max-h-36 overflow-y-auto">
              {mailLogs.map((log, index) => (
                <p key={index} className="text-zinc-400 text-left bg-black p-2 rounded border border-zinc-950">{log}</p>
              ))}
              {mailLogs.length === 0 && (
                <p className="text-zinc-600 italic">No corporate email bulletins dispatched in current session.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
