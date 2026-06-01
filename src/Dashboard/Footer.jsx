import React from 'react'
import '../assets/style/Footer.css';

function Footer({ showSidebar }) {
  return (
    <footer className={showSidebar ? 'myfooter' : 'myfooter-full'}>
      
      <div className="max-w-7xl mx-auto px-6 py-2 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        
        <div className='flex gap-6 xl:ml-4'>
          <a href="/privacypolicy" className='hover:underline'>Privacy</a>
          <a href="/cookiepolicy" className='hover:underline'>Cookie Policy</a>
        </div>

        <p className='xl:ml-18'>&copy; 2026 Works Mentor. All rights reserved.</p>

        <div className='flex gap-6 xl:mr-4'>
          <a href="/cookiesettings" className='hover:underline'>Cookie Setting</a>
          <a href="/termsconditions" className='hover:underline'>Terms & Conditions</a>
        </div>

      </div>
    </footer>
  );
}

export default Footer
