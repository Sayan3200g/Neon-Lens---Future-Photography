import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info */}
          <div>
            <h2 className="text-5xl md:text-7xl font-bold mb-8">LET'S CREATE <br /> <span className="text-[#7A2CFF] neon-text-purple">MAGIC</span> TOGETHER</h2>
            <p className="text-gray-400 mb-12 text-lg">
              Ready to freeze time? Whether it's a futuristic portrait session or a cinematic wedding, let's discuss how we can bring your vision to life.
            </p>

            <div className="space-y-8">
              <div className="flex items-center group">
                <div className="w-12 h-12 rounded-full bg-[#00E1FF]/10 flex items-center justify-center text-[#00E1FF] mr-4 group-hover:scale-110 transition-transform">
                  ✉️
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Email</p>
                  <p className="text-white text-lg font-semibold">hello@nexuslens.com</p>
                </div>
              </div>
              
              <div className="flex items-center group">
                <div className="w-12 h-12 rounded-full bg-[#7A2CFF]/10 flex items-center justify-center text-[#7A2CFF] mr-4 group-hover:scale-110 transition-transform">
                  📍
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Studio</p>
                  <p className="text-white text-lg font-semibold">Neo-Tokyo District 9, Japan</p>
                </div>
              </div>

              {/* SOCIAL MEDIA ICONS */}
              <div className="pt-8 border-t border-white/10">
                 <p className="text-xs text-gray-500 uppercase mb-4 tracking-widest">Follow The Journey</p>
                 <div className="flex gap-4">
                    {/* Instagram */}
                    <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-[#7A2CFF] hover:to-[#00E1FF] hover:border-transparent hover:shadow-[0_0_20px_rgba(0,225,255,0.4)] transition-all duration-300 transform hover:-translate-y-1 group">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </a>
                    {/* Twitter/X */}
                    <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-[#7A2CFF] hover:to-[#00E1FF] hover:border-transparent hover:shadow-[0_0_20px_rgba(0,225,255,0.4)] transition-all duration-300 transform hover:-translate-y-1 group">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                    </a>
                     {/* LinkedIn */}
                     <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-[#7A2CFF] hover:to-[#00E1FF] hover:border-transparent hover:shadow-[0_0_20px_rgba(0,225,255,0.4)] transition-all duration-300 transform hover:-translate-y-1 group">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    </a>
                    {/* Dribbble */}
                    <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-[#7A2CFF] hover:to-[#00E1FF] hover:border-transparent hover:shadow-[0_0_20px_rgba(0,225,255,0.4)] transition-all duration-300 transform hover:-translate-y-1 group">
                       <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-5.38c-3.72-.38-6.44-1.39-7.97-2.97-3.52 4.08-9.05 5.56-11.37 4.15 4.38-2.61 7.27-5.5 8.95-9.15"></path></svg>
                    </a>
                 </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="glass-panel p-8 md:p-10 rounded-3xl border border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs text-[#00E1FF] uppercase tracking-widest mb-2">Name</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-[#00E1FF] focus:outline-none focus:shadow-[0_0_15px_rgba(0,225,255,0.2)] transition-all" />
                </div>
                <div>
                  <label className="block text-xs text-[#00E1FF] uppercase tracking-widest mb-2">Email</label>
                  <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-[#00E1FF] focus:outline-none focus:shadow-[0_0_15px_rgba(0,225,255,0.2)] transition-all" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs text-[#00E1FF] uppercase tracking-widest mb-2">Subject</label>
                 <select className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-[#00E1FF] focus:outline-none transition-all">
                    <option>General Inquiry</option>
                    <option>Wedding Booking</option>
                    <option>Commercial Project</option>
                 </select>
              </div>

              <div>
                <label className="block text-xs text-[#00E1FF] uppercase tracking-widest mb-2">Message</label>
                <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-[#00E1FF] focus:outline-none focus:shadow-[0_0_15px_rgba(0,225,255,0.2)] transition-all"></textarea>
              </div>

              <button type="button" className="w-full py-4 bg-gradient-to-r from-[#00E1FF] to-[#7A2CFF] text-white font-bold uppercase tracking-widest rounded-lg hover:shadow-[0_0_30px_rgba(0,225,255,0.4)] transform hover:-translate-y-1 transition-all duration-300">
                Send Transmission
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;