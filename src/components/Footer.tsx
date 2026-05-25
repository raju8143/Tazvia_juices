"use client";

export default function Footer() {

  return (
    <footer id="contact" className="bg-foreground text-background pt-20 pb-10 rounded-t-[3rem] mt-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Logo & Description Column */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="flex flex-col items-center lg:items-start mb-6">
              <div className="relative flex items-center justify-center h-20 w-20 rounded-full overflow-hidden border border-background/20 shadow-md bg-white mb-3">
                <img
                  src="/images/Tazvia_Logo.png"
                  alt="Tazvia Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              
            </div>
            <p className="opacity-70 mb-6 max-w-sm">Premium, 100% natural fruit juices designed to refresh and energize your daily life.</p>
            
            {/* Social Icons Row */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <a 
                href="https://www.instagram.com/tazvia_official/" 
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-[#3B7A24] hover:text-white transition-colors" 
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links Column */}
          <div>
            <h4 className="font-bold text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3 opacity-70">
              <li><a href="#flavors" className="hover:text-tazvia-mango transition-colors">Our Flavors</a></li>
              <li><a href="#about" className="hover:text-tazvia-mango transition-colors">About Us</a></li>
              <li><a href="#benefits" className="hover:text-tazvia-mango transition-colors">Health Benefits</a></li>

            </ul>
          </div>
          
          {/* Contact Column */}
          <div>
            <h4 className="font-bold text-xl mb-6">Contact</h4>
            <ul className="space-y-3 opacity-70">
              <li>Hyderabad, Telangana</li>
              <li>tazviaofficial@gmail.com</li>
              <li></li>
            </ul>
          </div>
        </div>
        
        {/* Footer Bottom copyright */}
        <div className="text-center opacity-50 text-sm border-t border-background/10 pt-8">
          &copy; {new Date().getFullYear()} <span className="text-[#3B7A24] font-semibold">Tazvia</span> Simply Tazvia, Simply Pure. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
