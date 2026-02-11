
import React from 'react';
import Reviews from './Reviews';
import Process from './Process';
import ServiceAreas from './ServiceAreas';
import FinalCTA from './FinalCTA';

interface BlogPost4Props {
  onOpenQuote?: () => void;
}

const BlogPost4: React.FC<BlogPost4Props> = ({ onOpenQuote }) => {
  const bgImage = "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/6976c78bc1fa0c9f59a78f69.png";

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={bgImage} alt="Smoke Damage background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 relative z-10 w-full text-center text-white py-20">
          <div className="inline-block bg-black px-4 py-2 mb-6 shadow-xl">
            <span className="text-xs font-black uppercase tracking-[0.2em]">BLOG</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase mb-8 leading-[1.1] tracking-tighter drop-shadow-2xl max-w-5xl mx-auto">
            How Smoke and Soot Damage Your Property After a Fire
          </h1>
          <div className="flex flex-col items-center gap-2 mt-12 animate-bounce">
            <div className="w-1 h-12 bg-white opacity-40"></div>
            <div className="w-4 h-4 border-r-4 border-b-4 border-white rotate-45 opacity-60"></div>
            <div className="w-4 h-4 border-r-4 border-b-4 border-white rotate-45 opacity-40"></div>
          </div>
        </div>
      </section>

      {/* 2. Blog Body Content */}
      <section className="bg-white py-24">
        <div className="max-w-[1000px] mx-auto px-6 sm:px-12">
          <div className="space-y-12 text-gray-800">
            <div className="space-y-4">
              <h2 className="text-2xl font-black text-navy uppercase tracking-tight">
                Introduction
              </h2>
              <p className="text-lg leading-relaxed opacity-90">
                After a fire, smoke and soot can cause damage in places you would not expect. Even when flames stay in one room, smoke can travel through the whole building. Soot can settle on walls, furniture, and clothing, and it can keep causing problems over time. Many people try to wipe it away, but the wrong cleaning can smear residue and make stains worse. This post explains how smoke and soot affect your property and why proper cleanup matters. Knowing these details helps you take the right next step after a fire.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                What Smoke and Soot Really Are
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                Smoke is made of tiny particles released when materials burn, like wood, plastic, or fabric. Soot is a dark residue that forms when burning is not complete, and it sticks easily to surfaces. These particles can be gritty, oily, or powdery depending on what burned. Because the particles are so small, they can get into fabrics, vents, and cracks in walls. Over time, soot can stain paint, metal, and countertops, and it can damage items that seem fine at first. Understanding what it is helps explain why cleanup takes more than a quick wipe.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                How Smoke and Soot Spread
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                Smoke moves fast and follows air paths through doors, hallways, and ventilation systems. It can travel into bedrooms, closets, and even sealed cabinets through small gaps. Soot often settles on cooler surfaces, which means it can build up on walls and ceilings far from the fire. Turning on fans or HVAC systems too early can push soot deeper into ducts and filters. That spread can make odors stronger and increase cleaning needs in more rooms. Limiting airflow until the right cleanup plan is in place can reduce extra damage.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                Staining, Corrosion, and Surface Damage
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                Soot does not just look dirty; it can also harm materials if it sits too long. Some soot residues are acidic and can cause metals to corrode or discolor. Paint can yellow, plastics can haze, and glass can develop a film that is hard to remove. Fabrics can trap residue and odors, especially carpets, rugs, and upholstered furniture. If soot is rubbed into a surface, stains can set deeper and become harder to clean. Quick, correct cleanup helps protect items and improves the chance of saving them.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                Smoke Odors and Why They Linger
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                Smoke odors can stay even after you remove visible residue, because odors soak into materials. Drywall, insulation, carpet padding, and furniture foam can hold smell deep inside. Air fresheners can cover odors for a short time, but the smell often comes back later. Warm weather or humidity can make smoke odors feel stronger because materials release trapped particles. Odor control often needs special steps that treat the source, not just the air. That is why professional odor methods can make a big difference.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                How E.R.R. LLC Can Help
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                Professional cleanup is designed to remove residue safely and protect surfaces from more damage. E.R.R. LLC can inspect affected areas, identify where soot spread, and choose the right cleaning approach. The goal is to remove residue without smearing it across walls or pushing it deeper into fabrics. Odor control is also handled with methods that target the source of the smell. When cleanup is done correctly, the space is easier to repair and more comfortable to use. Early help can reduce long-term staining and help restore indoor comfort faster.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-black text-navy uppercase tracking-tight">
                Conclusion
              </h2>
              <p className="text-lg leading-relaxed opacity-90">
                Smoke and soot can affect a property even when flames are limited to one area. These particles spread, stain, and leave odors that can last if they are not treated correctly. Understanding how they work helps you avoid common mistakes that make damage worse. Professional inspection and cleanup can protect surfaces and improve the results of restoration. E.R.R. LLC can help clean residue, reduce odors, and prepare the space for repairs. Fast, careful action helps you move forward with a safer and cleaner home.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Reviews onOpenQuote={onOpenQuote} />
      <Process />
      <div className="bg-navy border-t border-white border-opacity-10 py-1"></div>
      <ServiceAreas />
      <FinalCTA onOpenQuote={onOpenQuote} />
    </div>
  );
};

export default BlogPost4;
