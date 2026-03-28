
import React from 'react';
import { Camera } from 'lucide-react';

const GalleryPage: React.FC = () => {
  const allPhotos = [
    "https://lh3.googleusercontent.com/d/1udNR40KsVWvP_DzFjGj2RrxYORmKkm-u",
    "https://lh3.googleusercontent.com/d/1vN6rOdkkJpQmq6G5PV41XmRYREeE2q_o",
    "https://lh3.googleusercontent.com/d/1OExXT-LT7tWDA-NUsF2lXe27Qp1NH0zO",
    "https://lh3.googleusercontent.com/d/194OV8i9wP2eUCTmB3pgYHBXnrcY-GOOB",
    "https://lh3.googleusercontent.com/d/1OtmQy73HNUUhjFCy2ZZWtxc8w4K73L5P",
    "https://lh3.googleusercontent.com/d/1Gk65nuF5pTyTuruwklIM0Li5c8j8SjFE",
    "https://lh3.googleusercontent.com/d/18Hm0ajMLlXQmcJMhbd6TNMuPCBRYbSzO",
    "https://lh3.googleusercontent.com/d/1dq1-H-4JBILfZkAtq99eyoQMf0V1Ci2B",
    "https://lh3.googleusercontent.com/d/1UDIbpoIQEizrntLQlTKy3HSIaxpjSsJW",
    "https://lh3.googleusercontent.com/d/1GjzJWZGBrPl9tuirY52cVlpZIv2TjZ1h",
    "https://lh3.googleusercontent.com/d/19LnMEVua7XYNbJVGMGwihd-qwxLuZTEX",
    "https://lh3.googleusercontent.com/d/1QycIV4PLTbUc-CZnjfdboXlMVNZy47dO",
    "https://lh3.googleusercontent.com/d/1P9azmFvgZ-cuXdcxw0xCSo8mn5f5y57Q",
    "https://lh3.googleusercontent.com/d/1XNfqO289yFfJvrbr6e8o2_YLsh5d0O3H",
    "https://lh3.googleusercontent.com/d/1hXhrjqgigxY7oFG1uryvujx7qIyhwNYB",
    "https://lh3.googleusercontent.com/d/1ID5bwGv1xBfxsL_7vl6KbQs2iAIqhSKG",
    "https://lh3.googleusercontent.com/d/1sym5mvVKGbfhFb2iPG4ktToIUOuXttLa",
    "https://lh3.googleusercontent.com/d/1hYRui_29elSK--CdjFKuyLn_y5ts1zI3",
    "https://lh3.googleusercontent.com/d/1-Punn5uPd0Nf3dxWrKcokxA8xQus61tL",
    "https://lh3.googleusercontent.com/d/11GYshJKPEnCMfR3JzmJgdmHdw4-2kaJm",
    "https://lh3.googleusercontent.com/d/1oIqGGf-a3d1Fgwhv0dIrmvDnsbZmV9bg",
    "https://lh3.googleusercontent.com/d/1CLPT-EAyFmPCBu5wm5HhKflIE16dLuFB",
    "https://lh3.googleusercontent.com/d/17cqT5Oyiq9iXVgtNv1j4sHHFQNdxe9gD",
    "https://lh3.googleusercontent.com/d/12bNW50Zh6phmVc7GCJ3mOSdGHr7JN1KA",
    "https://lh3.googleusercontent.com/d/1waAQ9enVlqpv5Q-rL2SM0zl2o-FBBbiV",
    "https://lh3.googleusercontent.com/d/15gQL3PFkQjH2wYkut7NjYaDDKikDzffo",
    "https://lh3.googleusercontent.com/d/17OKSQI8HId9gpyEgv0feMsx5XbR_MrBW",
    "https://lh3.googleusercontent.com/d/1N19FBuNdKnsmJkqe7wuMlYaq3IvNwPYB",
    "https://lh3.googleusercontent.com/d/1zn9x_ZIm7tEiCmgmo-GqAaAPFQ8M3wjf",
    "https://lh3.googleusercontent.com/d/15UvBwOrspKV3dfHsKEGTjRFImmeDTLls",
    "https://lh3.googleusercontent.com/d/1Xg4w61du0ObBFQYIRCz0RapqDkXk5Q0J",
    "https://lh3.googleusercontent.com/d/1h0Decc3eO6DTj42Al676lvK2TAS8v1LR",
    "https://lh3.googleusercontent.com/d/1BAi_uesDPJyKR1PNRp9Te1XnpoNftcMx",
    "https://lh3.googleusercontent.com/d/1c72zeF2eRbOOk02BaEsPBSu5jOr4jL_f",
    "https://lh3.googleusercontent.com/d/1qZ7mDE4S1L09YVSHDey1zFYR1s4376QW",
    "https://lh3.googleusercontent.com/d/1NGxTUl0SdhaxqaY1uQTPdeWaRo0Yq483",
    "https://lh3.googleusercontent.com/d/1gAUfDM14H_fKMfcmH0y7nPAyP0dWvjIF",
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
                  referrerPolicy="no-referrer"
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
