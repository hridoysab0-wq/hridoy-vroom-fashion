import React, { useState, useEffect } from 'react';
import { MessageSquare, Star, ThumbsUp, Send, CheckCircle, XCircle } from 'lucide-react';

interface SupportManagerProps {
  subPage: 'reviews-products' | 'reviews-feedback' | 'support-tickets' | 'support-chat';
}

export const SupportManager: React.FC<SupportManagerProps> = ({ subPage }) => {
  // 1. Reviews database state
  const [reviews, setReviews] = useState<any[]>(() => {
    return [
      { id: 1, author: 'Fahim Faisal', product: 'Vintage Raw Heavy Jacket', rating: 5, comment: 'Pristine fits! The drop shoulder heavy fabric feels incredible. Definitely Aarong level.', date: '2025-06-20', status: 'Approved' },
      { id: 2, author: 'Sultana Yeasmin', product: 'Dhaka Linen Casual Shirt', rating: 4, comment: 'Nice pastel colors. Perfect for summer afternoons in Banani.', date: '2025-06-19', status: 'Pending Approval' }
    ];
  });

  // 2. Feedback database state
  const [feedbacks, setFeedbacks] = useState<any[]>(() => {
    return [
      { id: 101, user: 'Arif Chowdhury', deliveryRating: 5, deliveryComment: 'Pathao boy was very polite. Received within 48 hours inside Uttara.', score: 98 },
      { id: 102, user: 'Farzana Riya', deliveryRating: 4, deliveryComment: 'Slight delay in delivery due to rain in Chittagong, but apparel quality is brilliant.', score: 85 }
    ];
  });

  // 3. Support Tickets database state
  const [tickets, setTickets] = useState<any[]>(() => {
    return [
      { id: 'tix-4050', requester: 'Imran Khan', subject: 'bKash Transaction Verification failed', priority: 'High', status: 'Open', message: 'Sent money to bKash merchant but transaction ID did not match automatically in portal.', date: '2025-06-21', replies: [] }
    ];
  });

  // 4. Live Chats database state
  const [activeSessionId, setActiveSessionId] = useState<number>(0);
  const [sessions, setSessions] = useState<any[]>([
    {
      id: 0,
      shopperName: 'Rakibul Islam (VIP)',
      phone: '01855443322',
      messages: [
        { sender: 'shopper', text: 'Assalamu alaikum, is the black style in stock in size L?' },
        { sender: 'admin', text: 'Walaikum Assalam! Yes Rakibul bhai, we have exactly 8 units left in Uttara warehouse.' },
        { sender: 'shopper', text: 'Perfect, placing order now.' }
      ]
    },
    {
      id: 1,
      shopperName: 'Nusrat Jahan',
      phone: '01999887766',
      messages: [
        { sender: 'shopper', text: 'Apurba style pink shirt size exchange question.' }
      ]
    }
  ]);

  // Input states
  const [ticketReplyInput, setTicketReplyInput] = useState('');
  const [liveChatInput, setLiveChatInput] = useState('');

  const handleApproveReview = (id: number) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
    alert('⭐ Review approved and published to product page!');
  };

  const handleRejectReview = (id: number) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, status: 'Disapproved' } : r));
    alert('❌ Review disapproved.');
  };

  const handleTicketReply = (id: string) => {
    if (!ticketReplyInput) return;
    setTickets(tickets.map(t => {
      if (t.id === id) {
        return {
          ...t,
          status: 'Resolved',
          replies: [...t.replies, { text: ticketReplyInput, sender: 'Admin Support', time: new Date().toLocaleTimeString() }]
        };
      }
      return t;
    }));
    setTicketReplyInput('');
    alert('💬 Reply submitted! Ticket marked as Resolved.');
  };

  const handleLiveChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveChatInput) return;

    setSessions(sessions.map(s => {
      if (s.id === activeSessionId) {
        return {
          ...s,
          messages: [...s.messages, { sender: 'admin', text: liveChatInput }]
        };
      }
      return s;
    }));

    setLiveChatInput('');
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      <div className="flex justify-between items-center border-b border-zinc-900 pb-3" id="support-header-row">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight font-sans">
            {subPage === 'reviews-products' && '⭐ Product Reviews Moderation'}
            {subPage === 'reviews-feedback' && '💬 Delivery Experience Feedback'}
            {subPage === 'support-tickets' && '🎟️ Support Hotlines tickets'}
            {subPage === 'support-chat' && '💬 Live Customer Engagement'}
          </h2>
          <p className="text-[10px] text-zinc-550 uppercase tracking-widest font-mono mt-0.5">
            {subPage === 'reviews-products' && 'Approve or delete loyalty ratings logged by shoppers'}
            {subPage === 'reviews-feedback' && 'Customer satisfactory ratios and Courier evaluation reports'}
            {subPage === 'support-tickets' && 'Troubleshoot ledger transactions failures or logistics tickets'}
            {subPage === 'support-chat' && 'Interact in real-time with customer base'}
          </p>
        </div>
      </div>

      {/* 1. Product Reviews */}
      {subPage === 'reviews-products' && (
        <div className="space-y-4" id="reviews-products-feed">
          {reviews.map(rev => (
            <div key={rev.id} className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl space-y-2 text-xs">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-extrabold text-white block text-sm">{rev.author}</span>
                  <span className="text-[10px] text-zinc-500">Rated for {rev.product} | {rev.date}</span>
                </div>
                <div className="flex items-center space-x-1 font-mono text-[#D4AF37]">
                  <Star size={11} fill="#D4AF37" />
                  <span className="font-bold text-xs">{rev.rating}/5</span>
                </div>
              </div>

              <p className="text-zinc-300 italic py-1 leading-relaxed bg-[#111111] p-3 rounded-md border border-zinc-950">{rev.comment}</p>

              <div className="flex justify-between items-center pt-1">
                <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-black uppercase ${rev.status === 'Approved' ? 'bg-green-500/10 text-green-500' : 'bg-amber-500/10 text-amber-500'}`}>
                  {rev.status}
                </span>

                {rev.status === 'Pending Approval' && (
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleApproveReview(rev.id)}
                      className="bg-green-600 hover:bg-green-550 text-white font-mono font-bold text-[10px] px-3 py-1 rounded cursor-pointer"
                    >
                      Approve Ratings
                    </button>
                    <button 
                      onClick={() => handleRejectReview(rev.id)}
                      className="bg-red-500/10 hover:bg-red-650 text-red-500 hover:text-white font-mono font-bold text-[10px] px-3 py-1 rounded cursor-pointer border border-red-505/10"
                    >
                      Disapprove
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. Delivery Feedback */}
      {subPage === 'reviews-feedback' && (
        <div className="space-y-4" id="reviews-delivery-feed">
          {feedbacks.map(f => (
            <div key={f.id} className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl flex justify-between items-center text-xs">
              <div className="space-y-1.5 flex-1 text-left">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-white text-sm">{f.user}</span>
                  <span className="bg-black text-[10px] font-mono border border-zinc-900 px-2 py-0.5 rounded text-zinc-500">Score Rating: {f.score}%</span>
                </div>
                <p className="text-zinc-405 leading-normal italic">"{f.deliveryComment}"</p>
              </div>

              <div className="flex items-center space-x-1 text-[#D4AF37] font-mono pl-4 shrink-0">
                <ThumbsUp size={12} fill="#D4AF37" />
                <span className="font-bold">{f.deliveryRating} / 5 stars</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Support Tickets */}
      {subPage === 'support-tickets' && (
        <div className="space-y-4" id="support-tickets-viewport">
          {tickets.map(t => (
            <div key={t.id} className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-3 text-xs" id={`tix-block-${t.id}`}>
              <div className="flex justify-between items-baseline">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-[#D4AF37] font-black text-sm">{t.id}</span>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-red-500/10 text-red-500">{t.priority} PRIORITY</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded font-mono text-[10px] font-bold ${t.status === 'Resolved' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500 animate-pulse'}`}>{t.status}</span>
              </div>

              <div className="bg-black p-3 rounded-lg border border-zinc-900 text-left font-sans">
                <span className="block text-[9px] text-zinc-500 font-mono uppercase">MESSAGE FROM {t.requester.toUpperCase()}:</span>
                <p className="font-bold text-white text-xs mt-0.5 mb-1">{t.subject}</p>
                <p className="text-zinc-300 leading-normal">{t.message}</p>
              </div>

              {/* Existing answers */}
              {t.replies.length > 0 && (
                <div className="pl-4 border-l border-zinc-800 space-y-2">
                  {t.replies.map((rep: any, idx: number) => (
                    <div key={idx} className="bg-zinc-900/60 p-2 text-left rounded border border-zinc-950">
                      <span className="block text-[8px] text-[#D4AF37] font-mono uppercase font-black">{rep.sender} replies at {rep.time}:</span>
                      <p className="text-zinc-200 mt-0.5">{rep.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {t.status === 'Open' && (
                <div className="pt-2 flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Type professional solution (e.g. Transaction verified. Balance appended manually)..."
                    className="flex-1 bg-black border border-zinc-850 p-2 rounded text-xs focus:outline-none"
                    value={ticketReplyInput}
                    onChange={(e) => setTicketReplyInput(e.target.value)}
                  />
                  <button
                    onClick={() => handleTicketReply(t.id)}
                    className="bg-[#D4AF37] hover:bg-amber-500 text-black px-4 py-2 rounded text-[10px] uppercase font-bold font-mono cursor-pointer"
                  >
                    Resolve ticket
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 4. Live Chat Portal */}
      {subPage === 'support-chat' && (
        <div className="bg-zinc-950 border border-zinc-910 rounded-xl overflow-hidden shadow-2xl h-96 flex" id="support-live-chat-panel">
          {/* Left Session Side list */}
          <div className="w-56 bg-black border-r border-zinc-900 flex flex-col divide-y divide-zinc-900 shrink-0">
            {sessions.map(s => (
              <div 
                key={s.id}
                onClick={() => setActiveSessionId(s.id)}
                className={`p-3 cursor-pointer text-left transition ${s.id === activeSessionId ? 'bg-zinc-950 border-l border-[#D4AF37]' : 'hover:bg-zinc-900/40'}`}
              >
                <span className="font-extrabold text-white text-[11px] block">{s.shopperName}</span>
                <span className="text-[10px] text-zinc-500 font-mono tracking-wider">{s.phone}</span>
              </div>
            ))}
          </div>

          {/* Right Message board */}
          <div className="flex-1 flex flex-col justify-between">
            {/* Conversation Log area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-zinc-950 flex flex-col">
              {sessions[activeSessionId]?.messages.map((msg: any, i: number) => {
                const isAdmin = msg.sender === 'admin';
                return (
                  <div 
                    key={i} 
                    className={`max-w-[80%] rounded-lg p-2.5 text-[11px] leading-relaxed text-left ${
                      isAdmin 
                        ? 'bg-[#D4AF37]/10 text-white self-end border border-[#D4AF37]/30' 
                        : 'bg-[#111111] text-zinc-300 self-start border border-zinc-900'
                    }`}
                  >
                    <span className="block text-[8px] uppercase tracking-wider text-zinc-500 font-mono mb-0.5">
                      {isAdmin ? 'VOGUE CLERK' : 'CUSTOMER CLIENT'}
                    </span>
                    <p className="text-zinc-200">{msg.text}</p>
                  </div>
                );
              })}
            </div>

            {/* Form submit */}
            <form onSubmit={handleLiveChatSend} className="bg-black p-3 border-t border-zinc-900 flex items-center space-x-2">
              <input 
                type="text" 
                placeholder={`Reply to ${sessions[activeSessionId]?.shopperName}...`}
                className="flex-1 bg-zinc-950 border border-zinc-850 p-2 text-xs focus:outline-none focus:border-[#D4AF37] h-9 text-white rounded font-sans"
                value={liveChatInput}
                onChange={(e) => setLiveChatInput(e.target.value)}
                required
              />
              <button 
                type="submit" 
                className="bg-[#D4AF37] hover:bg-amber-500 text-black rounded p-2 cursor-pointer shrink-0"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
