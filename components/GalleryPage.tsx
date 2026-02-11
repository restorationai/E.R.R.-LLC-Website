
import React from 'react';
import { Camera } from 'lucide-react';

const GalleryPage: React.FC = () => {
  const allPhotos = [
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4aee7406e3b31ecee.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4971000afead5f954.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d47b947f9739ead60b.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d47b947f06c9ead609.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d40708e4ef462e89fb.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4d017c39071f7fe55.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d45f9399221fa04b6c.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4aee7407fbd31ecef.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4aee7409e0931ecf1.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4d017c30b5cf7fe54.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d45f93992c07a04b69.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d40a7fd19988cf518a.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4d017c30252f7fe56.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d47b947fa2d9ead60a.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d40708e4704f2e89fd.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4d017c3d6cdf7fe57.jpeg"
  ];

  return (
    <div className="flex flex-col bg-navy min-h-screen">
      {/* Hero / Header for Gallery */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden border-b border-white border-opacity-10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/6976c78bc1fa0c9f59a78f69.png" 
            alt="Gallery background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 drop-shadow-2xl">Our Work</h1>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {allPhotos.map((src, i) => (
              <div 
                key={i} 
                className="break-inside-avoid overflow-hidden rounded-sm border-4 border-white border-opacity-10 shadow-2xl group transition-all duration-500 hover:border-primary"
              >
                <img 
                  src={src} 
                  alt={`Project ${i+1}`} 
                  className="w-full h-auto transition-all duration-700 transform group-hover:scale-105" 
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote Section */}
      <section className="bg-black py-20 text-white text-center border-y border-white border-opacity-10">
         <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-6">Quality is our signature</h2>
            <p className="text-xl opacity-60 italic leading-relaxed">
              "We treat every home as if it were our own. From minor water leaks to major fire recovery, our attention to detail and commitment to excellence is reflected in every photo you see here."
            </p>
         </div>
      </section>
    </div>
  );
};

export default GalleryPage;
