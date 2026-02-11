
import React from 'react';

const About: React.FC = () => {
  const logoUrl = "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/69865f06aee7404e8c2defc1.png";

  return (
    <section className="bg-navy py-24 text-white overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center gap-6 mb-8">
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">About Us</h2>
              <div className="flex-grow h-px bg-white bg-opacity-30"></div>
            </div>
            
            <p className="text-xl opacity-90 leading-relaxed mb-10 font-medium">
              E.R.R. LLC is a premier restoration company dedicated to serving both residential and commercial clients. 
              We specialize in returning properties to their pre-loss condition after fire, water, or mold damage. 
              Our team of professionals is committed to providing reliable, high-quality service to ensure 
              your property is restored safely and efficiently, helping our community recover when it matters most.
            </p>

            <div className="flex flex-wrap gap-5">
               {[
                 { src: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png', label: 'Google' },
                 { src: 'https://cdn-icons-png.flaticon.com/512/174/174855.png', label: 'Instagram' },
                 { src: 'https://cdn-icons-png.flaticon.com/512/124/124010.png', label: 'Facebook' },
                 { src: 'https://cdn-icons-png.flaticon.com/512/3046/3046121.png', label: 'TikTok' },
                 { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Better_Business_Bureau_logo.svg/1200px-Better_Business_Bureau_logo.svg.png', label: 'BBB' }
               ].map((icon, i) => (
                 <div key={i} className="w-14 h-14 rounded-full bg-white flex items-center justify-center p-2.5 shadow-xl cursor-pointer hover:bg-gray-100 transition-colors">
                   <img src={icon.src} alt={icon.label} className="w-full h-full object-contain" />
                 </div>
               ))}
            </div>
          </div>

          <div className="relative flex justify-center items-center">
             <img 
               src={logoUrl} 
               alt="E.R.R. LLC Logo" 
               className="w-full max-w-[280px] md:max-w-[400px] h-auto object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.4)] opacity-100"
             />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
