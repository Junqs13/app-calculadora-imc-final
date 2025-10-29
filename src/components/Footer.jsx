// src/components/Footer.jsx

function Footer() {
  return (
    <footer className="w-full bg-gray-900 p-6 shadow-lg mt-auto">
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center text-theme-light-green">
        <p>&copy; 2025 Vitality Tech. Todos os direitos reservados.</p>
        
        <div className="flex space-x-5">
          
          {/* --- SVG CORRIGIDO (INSTAGRAM SÓLIDO) --- */}
          <a href="#" className="text-theme-light-green hover:text-theme-teal transition-colors" title="Instagram">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069s-3.584-.012-4.849-.069c-3.225-.149-4.771-1.664-4.919-4.919-.058-1.265-.069-1.644-.069-4.849 0-3.204.012-3.584.069-4.849.149-3.227 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163m0 3.67c-3.4 0-6.16 2.76-6.16 6.16s2.76 6.16 6.16 6.16 6.16-2.76 6.16-6.16-2.76-6.16-6.16-6.16zm0 10.01a3.85 3.85 0 1 1 0-7.7 3.85 3.85 0 0 1 0 7.7zM18.4 5.59a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/>
            </svg>
          </a>

          
          <a href="#" className="text-theme-light-green hover:text-theme-teal transition-colors" title="YouTube">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.377.505 9.377.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
          
        
          <a href="#" className="text-theme-light-green hover:text-theme-teal transition-colors" title="X (Twitter)">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

       
          <a href="#" className="text-theme-light-green hover:text-theme-teal transition-colors" title="LinkedIn">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          {/* --- SVG CORRIGIDO (TIKTOK SÓLIDO) --- */}
          <a href="#" className="text-theme-light-green hover:text-theme-teal transition-colors" title="TikTok">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16.6 5.82s.51-2.19.8-3.28c.19-.74.1-1.19-.79-1.45-.88-.26-1.78-.22-2.66.04-.49.14-.96.34-1.4.61v8.74c0 1.54.95 2.94 2.37 3.52 1.42.58 3.03.41 4.28-.46.1-.07.19-.15.28-.23.1-.09.18-.2.27-.31.09-.11.17-.22.25-.34.08-.12.14-.24.21-.37.06-.12.12-.24.16-.37.05-.13.09-.26.12-.4.03-.13.05-.27.06-.4.01-.13.01-.27.01-.4v-4.03c-1.44.05-2.89.35-4.2.97-.57.26-1.1.59-1.62.93v-3.08c.5-.3.99-.51 1.48-.62.3-.06.6-.09.9-.11.08-.01.15-.01.23 0zM12 11.38v-3.1c-.83.2-1.64.55-2.39 1.04-1.13.73-2.05 1.76-2.64 3-.59 1.25-.85 2.65-.74 4.05.11 1.4.62 2.74 1.46 3.86.84 1.11 2.02 1.95 3.39 2.4.1.03.2.06.31.09.1.03.21.05.31.07.11.02.22.04.33.05.12.01.23.02.35.02.99 0 1.97-.24 2.83-.73.85-.48 1.55-1.18 2.02-2.03.43-.77.63-1.65.58-2.54-.04-.88-.33-1.74-.83-2.51-.5-.77-1.19-1.4-1.99-1.87-.86-.52-1.83-.8-2.81-.82-.09 0-.19 0-.28.01z"/>
            </svg>
          </a>
          
        </div>
      </div>
    </footer>
  );
}

export default Footer;