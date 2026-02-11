
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageType } from '../App';

interface GalleryProps {
  onNavigate?: (page: PageType) => void;
}

const Gallery: React.FC<GalleryProps> = ({ onNavigate }) => {
  // Using 8 of the provided images for the home section as requested
  const photos = [
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4aee7406e3b31ecee.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4971000afead5f954.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d47b947f9739ead60b.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d47b947f06c9ead609.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d40708e4ef462e89fb.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4d017c39071f7fe55.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d45f9399221fa04b6c.jpeg",
    "https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/698679d4aee7407fbd31ecef.jpeg",
  ];

  return (
    <section className="bg-navy py-24 text-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="inline-block bg-black text-white px-4 py-1.5 text-xs font-black uppercase tracking-[0.3em] mb-4">See why our customers love us</span>
            <div className="flex items-center gap-6">
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">Our Work</h2>
              <div className="hidden md:block flex-grow h-px bg-white bg-opacity-30 w-72"></div>
            </div>
          </div>
          <button 
            onClick={() => onNavigate?.('gallery')}
            className="bg-white text-navy font-black uppercase px-8 py-4 text-base flex items-center gap-3 hover:bg-primary hover:text-white transition-all rounded-sm shadow-xl"
          >
            See All Photos <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {photos.map((src, i) => (
            <div key={i} className="overflow-hidden rounded-sm border-2 border-white border-opacity-10 group shadow-lg aspect-square">
              <img src={src} alt={`Restoration project ${i+1}`} className="w-full h-full object-cover transition-all duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
