
import React from 'react';
import { PageType } from '../App';

interface FooterProps {
  onOpenQuote?: () => void;
  onNavigate?: (page: PageType) => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenQuote, onNavigate }) => {
  const areas = [
    "Keasbey, NJ"
  ];

  return (
    <footer className="bg-white text-navy pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-20">
          {/* Company Info Card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg p-10 shadow-[0_20px_80px_-20px_rgba(0,0,0,0.3)] border border-gray-50 max-w-sm">
               <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 bg-navy rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center p-3 border-4 border-gray-50 shadow-inner">
                    <img 
                      src="https://storage.googleapis.com/msgsndr/Tx5eKisj3Xluq1SeZKe3/media/69865f06aee7404e8c2defc1.png" 
                      alt="E.R.R. LLC" 
                      className="w-full h-auto" 
                    />
                  </div>
                  <div>
                    <h4 className="font-black uppercase text-2xl italic leading-[0.85]">E.R.R. LLC<br/><span className="text-sm font-bold opacity-60 not-italic tracking-wider">Restoration</span></h4>
                    <p className="text-base font-bold opacity-60 mt-2">Keasbey, NJ</p>
                    <p className="text-xs font-bold opacity-40">errllc@gmail.com</p>
                  </div>
               </div>
               
               <div className="flex flex-col gap-3 font-black uppercase text-xs tracking-widest text-center mb-10">
                  <a 
                    href="tel:732-500-7956" 
                    className="w-full py-4 bg-[#ff0000] border-2 border-[#ff0000] text-white rounded-sm hover:bg-transparent hover:text-[#ff0000] transition-all text-sm shadow-md"
                  >
                    (732) 500-7956
                  </a>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => onNavigate?.('contact')}
                      className="flex-1 py-4 border-2 border-navy hover:bg-navy hover:text-white transition-all text-xs"
                    >
                      Contact
                    </button>
                    <button 
                      onClick={onOpenQuote}
                      className="flex-1 py-4 bg-navy text-white hover:bg-opacity-90 transition-all text-xs"
                    >
                      Get Quote
                    </button>
                  </div>
               </div>

               <div className="flex justify-between items-center px-4">
                  {[
                    { src: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png' },
                    { src: 'https://cdn-icons-png.flaticon.com/512/124/124010.png' },
                    { src: 'https://cdn-icons-png.flaticon.com/512/174/174855.png' },
                    { src: 'https://cdn-icons-png.flaticon.com/512/3046/3046121.png' },
                    { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Better_Business_Bureau_logo.svg/1200px-Better_Business_Bureau_logo.svg.png' }
                  ].map((s, i) => (
                    <img key={i} src={s.src} className="w-7 h-7 object-contain opacity-50 hover:opacity-100 transition-opacity cursor-pointer" />
                  ))}
               </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h5 className="font-black uppercase text-sm tracking-[0.25em] mb-8 border-b-2 border-navy border-opacity-10 pb-2 inline-block whitespace-nowrap">Business</h5>
            <ul className="space-y-4 text-base font-black uppercase tracking-wider opacity-80">
              <li><button onClick={() => onNavigate?.('home')} className="hover:text-primary transition-colors text-left uppercase">Home</button></li>
              <li><button onClick={() => onNavigate?.('gallery')} className="hover:text-primary transition-colors text-left uppercase">Gallery</button></li>
              <li><button onClick={() => onNavigate?.('blog')} className="hover:text-primary transition-colors text-left uppercase">Blog</button></li>
              <li><button onClick={() => onNavigate?.('contact')} className="hover:text-primary transition-colors text-left uppercase">Contact</button></li>
              <li><a href="#" className="hover:text-primary transition-colors text-primary italic">Review Us</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-black uppercase text-sm tracking-[0.25em] mb-8 border-b-2 border-navy border-opacity-10 pb-2 inline-block whitespace-nowrap">Services</h5>
            <ul className="space-y-4 text-base font-black uppercase tracking-wider opacity-80">
              <li><button onClick={() => onNavigate?.('fire-damage')} className="hover:text-primary transition-colors text-left uppercase">Fire Restoration</button></li>
              <li><button onClick={() => onNavigate?.('water-damage')} className="hover:text-primary transition-colors text-left uppercase">Water Damage</button></li>
              <li><button onClick={() => onNavigate?.('mold-remediation')} className="hover:text-primary transition-colors text-left uppercase">Mold Remediation</button></li>
              <li><a href="#" className="hover:text-primary transition-colors">Emergency Response</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">24/7 Cleanup</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-black uppercase text-sm tracking-[0.25em] mb-8 border-b-2 border-navy border-opacity-10 pb-2 inline-block whitespace-nowrap">Service Area</h5>
            <ul className="space-y-4 text-base font-black uppercase tracking-wider opacity-80">
              {areas.map((area, i) => (
                <li key={i} className="hover:text-primary transition-colors cursor-default whitespace-nowrap">{area}</li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-black uppercase text-sm tracking-[0.25em] mb-8 border-b-2 border-navy border-opacity-10 pb-2 inline-block whitespace-nowrap">Hours</h5>
            <ul className="space-y-3 text-[11px] font-black uppercase tracking-widest opacity-80">
              <li className="flex justify-between items-center whitespace-nowrap"><span>Sun:</span> <span className="text-[#ff0000] ml-4">Closed</span></li>
              <li className="flex justify-between items-center whitespace-nowrap"><span>Mon:</span> <span className="ml-4">8am - 5pm</span></li>
              <li className="flex justify-between items-center whitespace-nowrap"><span>Tue:</span> <span className="ml-4">8am - 5pm</span></li>
              <li className="flex justify-between items-center whitespace-nowrap"><span>Wed:</span> <span className="ml-4">8am - 5pm</span></li>
              <li className="flex justify-between items-center whitespace-nowrap"><span>Thu:</span> <span className="ml-4">8am - 5pm</span></li>
              <li className="flex justify-between items-center whitespace-nowrap"><span>Fri:</span> <span className="ml-4">8am - 5pm</span></li>
              <li className="flex justify-between items-center whitespace-nowrap"><span>Sat:</span> <span className="text-[#ff0000] ml-4">Closed</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-black uppercase tracking-widest opacity-50">
           <p>© {new Date().getFullYear()} E.R.R. LLC. Professional Restoration Services in Keasbey, NJ.</p>
           <div className="flex gap-10">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
