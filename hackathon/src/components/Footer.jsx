import React from 'react'

export function Footer() {
    

    return (
        <>
          <footer className="bg-[#231e2a] text-white p-8 ">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* About */}
        <div>
          <h2 className="text-xl font-bold">Campus Issue Reporting</h2>
          <p className="mt-2 text-sm">
            Making campus life safer, cleaner and more responsive. Your voice matters.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold">Quick Links</h3>
          <ul className="mt-2 space-y-1 text-sm">
            <li><a href="#" className="hover:underline">Home</a></li>
            <li><a href="#" className="hover:underline">Report an Issue</a></li>
            <li><a href="#" className="hover:underline">Track Status</a></li>
            <li><a href="#" className="hover:underline">Contact Support</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold">Contact</h3>
          <ul className="mt-2 space-y-1 text-sm">
            <li>Email: support@campusapp.edu</li>
            <li>Phone: +91-XXXX-XXXX</li>
            <li className="flex space-x-3 mt-3">
              {/* Social icons here */}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 mt-6 pt-4 text-center text-sm">
        © 2025 Your College Name. All rights reserved.
      </div>
    </footer>
        </>
    )
}
