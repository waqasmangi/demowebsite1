
import React from 'react';
import { Star, Flame } from 'lucide-react';
import Reveal from './Reveal';
import { ReviewItem } from '../types';

const Reviews: React.FC = () => {
  const reviews: ReviewItem[] = [
    {
      name: "Bimbo X",
      text: "Ish came to install our new boiler today - with short notice! He has great communication and very efficient in doing his job! Nothing was too much trouble.",
      tag: "Boiler Install"
    },
    {
      name: "Chanai23",
      text: "Ish fitted me a beautiful new bathroom complete with tiling, plumbing, heating and all my appliances. Ish was very professional and tidy throughout.",
      tag: "Bathroom Refurb"
    },
    {
      name: "Joe Johnston",
      text: "Reached out to Ishmael and came and sorted a bath leaking from upstairs to our kitchen on the same day. Works quick and efficiently highly recommended.",
      tag: "Emergency Leak"
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-blue-50/30 relative">
      <div className="max-w-7xl mx-auto px-4 relative z-20">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-2">Real 5-Star Stories</h2>
          <p className="text-slate-500 font-bold text-lg">Trusted by homeowners across Birmingham</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <Reveal key={i} delay={i * 150}>
              <div className="bg-white p-8 rounded-[30px] shadow-xl hover:-translate-y-2 transition-all duration-300 border border-white h-full flex flex-col relative group">
                <div className="absolute top-8 right-8 text-blue-100 group-hover:text-blue-400 transition-colors">
                   <Flame size={32} />
                </div>
                
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} fill="currentColor" size={18} />)}
                </div>
                
                <p className="text-slate-600 font-medium leading-relaxed mb-6 flex-grow">"{review.text}"</p>
                
                <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                  <div>
                      <p className="font-bold text-slate-900">{review.name}</p>
                      <p className="text-xs text-blue-500 font-bold uppercase tracking-wider mt-1">{review.tag}</p>
                  </div>
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400 text-lg">
                      {review.name.charAt(0)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
