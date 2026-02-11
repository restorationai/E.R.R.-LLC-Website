
import React from 'react';
import Reviews from './Reviews';
import Process from './Process';
import ServiceAreas from './ServiceAreas';
import FinalCTA from './FinalCTA';

interface BlogPost3Props {
  onOpenQuote?: () => void;
}

const BlogPost3: React.FC<BlogPost3Props> = ({ onOpenQuote }) => {
  const bgImage = "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/6976c78bc1fa0c9f59a78f69.png";

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={bgImage} alt="Fire Damage background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 relative z-10 w-full text-center text-white py-20">
          <div className="inline-block bg-black px-4 py-2 mb-6 shadow-xl">
            <span className="text-xs font-black uppercase tracking-[0.2em]">BLOG</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase mb-8 leading-[1.1] tracking-tighter drop-shadow-2xl max-w-5xl mx-auto">
            Understanding Fire Damage and the Restoration Process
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
                A fire can change a home or business in minutes, but the damage can last much longer. Even after flames are out, smoke and soot can spread through rooms and coat surfaces. Heat can weaken materials, and water used to put out the fire can add more damage. Because of this, fire damage is not always just one problem; it is often several at once. This post explains what fire damage can do and what the restoration process usually looks like. Knowing the steps can help you feel more prepared during a stressful time.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                How Fire Damages a Building
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                Fire can weaken wood, drywall, flooring, and support parts of a building. High heat can warp doors, crack windows, and cause materials to lose strength. Some damage is obvious, like burned walls, but other damage is hidden, like wiring problems. Heat can also damage insulation and make certain areas unsafe to enter. A careful inspection helps identify what needs to be removed and what can be saved. This step protects people and helps the restoration plan move forward safely.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                Smoke and Soot Travel Far
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                Smoke and soot can move through vents, hallways, and open spaces very quickly. They can settle in rooms that were never touched by flames, including closets and bedrooms. Soot can stain paint, fabrics, and countertops, and it can damage items if left too long. Smoke odors can sink into carpets, furniture, and curtains and stay there for weeks or months. Basic cleaning may not remove these particles because they are small and cling to surfaces. Professional cleanup helps remove residue and reduce odors the right way.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                What the Restoration Process Includes
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                Fire restoration usually starts with securing the property and inspecting damage. Teams may board up openings, remove unsafe debris, and set up equipment to protect the space. Next, smoke and soot cleanup begins, using tools and cleaning steps made for fire residue. Odor control is often part of the process because smoke smells can linger in materials. If there was water from firefighting, drying and moisture checks may also be needed. The goal is to stabilize the building so repairs can begin and the space can be used again.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                Why Professional Help Matters
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                Fire damage restoration is not just cleaning; it is also about safety and prevention. Some residues can irritate skin and lungs, and damaged materials can be unstable. Professionals know how to remove debris, clean soot, and treat odors without spreading residue. They also use moisture checks to find hidden dampness that could lead to mold later. E.R.R. LLC focuses on clear steps, careful work, and a safer path back to normal. Professional help can save time and reduce the risk of problems returning.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-black text-navy uppercase tracking-tight">
                How to Support Recovery After a Fire
              </h3>
              <p className="text-lg leading-relaxed opacity-90">
                After a fire, keep people safe and avoid entering damaged areas if the structure looks weak. Take photos of damage and keep important documents and valuables protected if you can. Do not run fans in heavy soot areas unless professionals tell you to, because it can spread residue. Open windows only if it is safe and weather allows, but do not rely on fresh air alone to fix odors. Call a restoration team early so they can inspect, plan, and begin cleanup quickly. A fast, organized response helps move the recovery forward.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-black text-navy uppercase tracking-tight">
                Conclusion
              </h2>
              <p className="text-lg leading-relaxed opacity-90">
                Fire damage can affect structure, air quality, belongings, and comfort all at once. Understanding the process helps you know what happens next and why each step matters. Inspection, cleanup, odor control, and drying work together to stabilize the property. Professional restoration helps reduce risk and prepares the space for repairs. E.R.R. LLC can help clean, stabilize, and guide the next steps after fire damage. With the right help, it is possible to move forward and rebuild confidence in the space.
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

export default BlogPost3;
