
import React from 'react';
import { ArrowRight, Star, Users, FileCheck, Flame, Search, HandCoins, MapPin } from 'lucide-react';

interface FireDamagePageProps {
  onOpenQuote?: () => void;
}

const FireDamagePage: React.FC<FireDamagePageProps> = ({ onOpenQuote }) => {
  const bgImageReviewsCTA = "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/6976c78bc1fa0c9f59a78f69.png";
  const heroImage = "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/697e9be266e7ca4d0885c947.png";
  
  const steps = [
    { icon: <Users size={45} />, label: "Free Consultation" },
    { icon: <FileCheck size={45} />, label: "Inspection & Assessment" },
    { icon: <Flame size={45} />, label: "Fire Damage Cleanup" },
    { icon: <Search size={45} />, label: "Final Inspection" },
    { icon: <HandCoins size={45} />, label: "Completion" },
  ];

  const areas = [
    "Keasbey, NJ"
  ];

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Fire Damage Restoration" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 relative z-10 w-full text-center text-white py-20">
          <h1 className="text-6xl md:text-8xl font-black uppercase mb-8 leading-[0.9] tracking-tighter drop-shadow-2xl">
            Fire Damage<br/>Restoration
          </h1>
          <p className="max-w-3xl mx-auto text-xl md:text-2xl font-bold mb-12 drop-shadow-lg">
            E.R.R. LLC provides fire damage restoration to clean and restore your property in Keasbey, NJ. We work quickly to prevent further damage and help you move forward.
          </p>
          <button 
            onClick={onOpenQuote}
            className="bg-primary hover:bg-opacity-90 text-white font-black uppercase px-12 py-5 text-xl tracking-widest shadow-2xl transition-transform hover:scale-105"
          >
            Get Free Quote
          </button>
        </div>
      </section>

      {/* 2. Main Content Intro Section */}
      <section className="bg-white py-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
          <div className="max-w-4xl mx-auto text-center mb-20 space-y-8">
            <p className="text-lg md:text-xl font-medium text-gray-700 leading-relaxed">
              Fire damage can affect more than what you see right away. Smoke and soot can travel through a home or building in Keasbey and stick to walls, ceilings, furniture, and personal items. Heat from the fire can also weaken materials and leave behind strong smells that are hard to remove without proper cleaning.
            </p>
            <p className="text-lg md:text-xl font-medium text-gray-700 leading-relaxed">
              E.R.R. LLC helps clean up fire damage and address the effects left behind by smoke and soot. We check damaged areas carefully, remove unsafe materials when needed, and clean surfaces to help improve safety and stability. Our process focuses on reducing odors and preventing further damage to the property.
            </p>
            <p className="text-lg md:text-xl font-medium text-gray-700 leading-relaxed">
              Whether the fire damage is limited to one room or impacts the entire property, our goal is to help restore the space so repairs can begin. E.R.R. LLC works efficiently and carefully to help you return the property to normal use as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <img 
              src="https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/6976ca38d4fb90f6c9eda078.png" 
              alt="Fire cleanup process 1" 
              className="w-full aspect-video object-cover rounded-sm shadow-xl" 
            />
            <img 
              src="https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/6976ca38eb392b0a3c67d305.png" 
              alt="Fire cleanup process 2" 
              className="w-full aspect-video object-cover rounded-sm shadow-xl" 
            />
            <img 
              src="https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/6977ca5ab600b16e3840d421.png" 
              alt="Fire cleanup process 3" 
              className="w-full aspect-video object-cover rounded-sm shadow-xl" 
            />
          </div>
        </div>
      </section>

      {/* 3. Reviews Section */}
      <section className="relative py-24 bg-navy overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={bgImageReviewsCTA} alt="Reviews background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 relative z-10 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-24 gap-8">
            <div>
              <div className="inline-block bg-black text-white px-6 py-2.5 text-sm font-black uppercase tracking-widest mb-4">
                DISCOVER WHAT OUR CUSTOMERS HAVE TO SAY ABOUT US
              </div>
              <div className="flex items-center gap-6">
                <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter drop-shadow-2xl">REVIEWS</h2>
                <div className="flex-grow h-0.5 bg-primary bg-opacity-60 min-w-[200px]"></div>
              </div>
            </div>
            <button 
              onClick={onOpenQuote}
              className="bg-white text-black font-black uppercase px-10 py-5 text-lg flex items-center gap-3 hover:bg-primary hover:text-white transition-all shadow-2xl self-start md:self-center"
            >
              CONTACT US NOW <ArrowRight size={24} className="text-primary" />
            </button>
          </div>
          <div className="max-w-2xl mx-auto text-center bg-black p-16 rounded-xl border-4 border-white shadow-2xl">
            <h3 className="text-4xl md:text-5xl font-black uppercase mb-10 tracking-tight">REVIEW US ON GOOGLE</h3>
            <div className="flex justify-center gap-2 mb-12">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={40} className="fill-orange-400 text-orange-400" />
              ))}
            </div>
            <button className="bg-primary hover:bg-opacity-90 text-white font-black uppercase px-12 py-5 text-xl tracking-tight">
              LEAVE US A REVIEW
            </button>
          </div>
        </div>
      </section>

      {/* 4. Our Process Section */}
      <section className="bg-navy py-24 text-white border-t border-white border-opacity-10">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 text-center">
          <div className="flex items-center justify-center gap-6 mb-4">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">Our Process</h2>
            <div className="w-1/3 h-px bg-white bg-opacity-20 hidden md:block"></div>
          </div>
          <p className="text-xl opacity-80 mb-24 font-medium italic">Our process is simple and only contains a few simple steps.</p>
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="flex-1 w-full flex flex-col items-center">
                <div className="w-32 h-32 rounded-full border-4 border-navy bg-white flex items-center justify-center text-navy mb-12 shadow-2xl relative">
                  {step.icon}
                  {idx < steps.length - 1 && (
                    <div className="hidden md:block absolute left-full top-1/2 w-full h-1 bg-white opacity-20 -translate-y-1/2"></div>
                  )}
                </div>
                <div className="w-full relative">
                   <div className="bg-white text-navy py-5 px-3 font-black uppercase text-sm rounded-sm shadow-2xl">
                      <span className="block tracking-tight">{step.label}</span>
                   </div>
                   {/* Step Arrow */}
                   <div className="absolute top-1/2 -right-4 w-8 h-8 bg-white transform rotate-45 -translate-y-1/2 hidden md:block z-0"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Service Areas Section */}
      <section className="bg-navy py-32 text-white border-t border-white border-opacity-10">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 flex flex-col items-center">
          <h2 className="text-6xl md:text-7xl font-black uppercase tracking-tighter mb-20 text-center">
            PROUDLY SERVING<br/>KEASBEY, NJ
          </h2>
          <div className="w-full grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-y-10 gap-x-32 max-w-4xl text-center">
            {areas.map((area, i) => (
              <div key={i} className="flex items-center justify-center gap-6 text-2xl font-black uppercase tracking-[0.1em] group border-b border-white border-opacity-5 pb-4">
                <MapPin size={32} className="text-primary group-hover:scale-125 transition-transform duration-300" />
                <span className="group-hover:text-primary transition-colors">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final CTA Section */}
      <section className="relative py-40 bg-navy overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={bgImageReviewsCTA} alt="Final CTA background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center text-white">
          <h2 className="text-5xl md:text-8xl font-black uppercase mb-6 tracking-tighter drop-shadow-2xl">
            READY TO TAKE THE NEXT STEP?
          </h2>
          <h3 className="text-5xl md:text-8xl font-black uppercase mb-16 tracking-tighter italic opacity-90 drop-shadow-2xl">
            GET A FREE QUOTE TODAY!
          </h3>
          <button 
            onClick={onOpenQuote}
            className="bg-primary hover:bg-opacity-90 text-white font-black uppercase px-16 py-6 rounded-md transition-all text-2xl tracking-[0.3em] shadow-2xl transform hover:scale-105"
          >
            GET A FREE QUOTE
          </button>
        </div>
      </section>
    </div>
  );
};

export default FireDamagePage;
