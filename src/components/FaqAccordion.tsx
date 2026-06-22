/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { FAQS } from '../data';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-3 font-sans">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white inline-flex items-center space-x-2">
          <HelpCircle className="text-[#D4AF37]" size={26} />
          <span>Frequently Asked Questions</span>
        </h2>
        <p className="text-zinc-500 text-xs md:text-sm mt-1 uppercase tracking-widest font-mono">
          Got questions? We have answers.
        </p>
      </div>

      <div className="space-y-2">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx}
              className="border border-zinc-900 rounded-lg overflow-hidden bg-zinc-950 transition-all hover:border-[#D4AF37]/30"
            >
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full flex items-center justify-between p-4 text-left font-bold text-sm md:text-base text-zinc-200 hover:text-white transition focus:outline-none cursor-pointer"
              >
                <span className="pr-4">{faq.question}</span>
                <ChevronDown 
                  size={18} 
                  className={`text-[#D4AF37] transition-transform duration-300 transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
                />
              </button>

              <div 
                className={`transition-all duration-300 ease-in-out ${
                  isOpen ? 'max-h-52 opacity-100 border-t border-zinc-900/50 p-4 bg-[#111111]/40' : 'max-h-0 opacity-0 overflow-hidden'
                }`}
              >
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
