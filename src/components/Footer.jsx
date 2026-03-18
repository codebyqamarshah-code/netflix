import React from 'react'

function Footer() {
  return (
    <div>
 
    <footer className="w-full bg-black text-gray-400 py-10 px-6">
      {/* Contact Section */}
      <div className="max-w-6xl mx-auto">
        <p className="mb-6">
          <a href="https://help.netflix.com/contactus" className="hover:underline">
            Questions? Contact us.
          </a>
        </p>

        {/* Links Grid */}
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6 text-sm">
          <li><a href="https://help.netflix.com/support/412" className="hover:underline">FAQ</a></li>
          <li><a href="https://help.netflix.com" className="hover:underline">Help Center</a></li>
          <li><a href="/youraccount" className="hover:underline">Account</a></li>
          <li><a href="https://media.netflix.com/" className="hover:underline">Media Center</a></li>
          <li><a href="http://ir.netflix.com/" className="hover:underline">Investor Relations</a></li>
          <li><a href="https://jobs.netflix.com/jobs" className="hover:underline">Jobs</a></li>
          <li><a href="/watch" className="hover:underline">Ways to Watch</a></li>
          <li><a href="https://help.netflix.com/legal/termsofuse" className="hover:underline">Terms of Use</a></li>
          <li><a href="https://help.netflix.com/legal/privacy" className="hover:underline">Privacy</a></li>
          <li><a href="#" className="hover:underline">Cookie Preferences</a></li>
          <li><a href="https://help.netflix.com/legal/corpinfo" className="hover:underline">Corporate Information</a></li>
          <li><a href="https://help.netflix.com/contactus" className="hover:underline">Contact Us</a></li>
          <li><a href="https://fast.com" className="hover:underline">Speed Test</a></li>
          <li><a href="https://help.netflix.com/legal/notices" className="hover:underline">Legal Notices</a></li>
          <li><a href="https://www.netflix.com/pk/browse/genre/839338" className="hover:underline">Only on Netflix</a></li>
        </ul>

        {/* Language Selector */}
        <div className="mb-6">
          <label htmlFor="language" className="mr-2">Select Language</label>
          <select
            id="language"
            name="LanguageSelect"
            className="bg-black border border-gray-500 px-2 py-1 rounded text-sm"
          >
            <option value="en-PK">English</option>
          </select>
        </div>

        {/* Footer Bottom */}
        <p className="text-sm mb-4">Netflix Pakistan</p>

        {/* reCAPTCHA Notice */}
        <div className="text-xs text-gray-500 space-y-2">
          <p>
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
            <button className="text-blue-500 hover:underline">Learn more.</button>
          </p>
          <p>
            The information collected by Google reCAPTCHA is subject to the Google{" "}
            <a href="https://policies.google.com/privacy" className="hover:underline">Privacy Policy</a>{" "}
            and{" "}
            <a href="https://policies.google.com/terms" className="hover:underline">Terms of Service</a>.
          </p>
        </div>
      </div>
    </footer>
 



    </div>
  )
}

export default Footer
