{/* --- CONTACT SECTION --- */}
<section id="contact" className="py-24 bg-slate-50">
  <div className="max-w-7xl mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-extrabold text-slate-900">Get in Touch</h2>
      <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
        Have a question about our AI models or want to collaborate? Drop us a message and our team will get back to you within 24 hours.
      </p>
    </div>

    <div className="grid lg:grid-cols-3 gap-12">
      {/* Contact Information Cards */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-transform hover:-translate-y-1">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 text-xl">📍</div>
          <h4 className="text-lg font-bold text-slate-900">Our Location</h4>
          <p className="text-slate-600 mt-2 text-sm leading-relaxed">
            123 Innovation Way, Tech City<br />
            Silicon Valley, CA 94025
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-transform hover:-translate-y-1">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4 text-xl">📧</div>
          <h4 className="text-lg font-bold text-slate-900">Email Us</h4>
          <p className="text-slate-600 mt-2 text-sm">contact@ailab.project</p>
          <p className="text-slate-600 text-sm">support@ailab.project</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-transform hover:-translate-y-1">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 text-xl">📞</div>
          <h4 className="text-lg font-bold text-slate-900">Phone</h4>
          <p className="text-slate-600 mt-2 text-sm">+1 (555) 000-AI-LAB</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
              <input 
                type="email" 
                placeholder="john@example.com" 
                className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Subject</label>
            <select className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all">
              <option>AI Consulting</option>
              <option>Project Collaboration</option>
              <option>General Inquiry</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">Message</label>
            <textarea 
              rows={4} 
              placeholder="Tell us about your AI goals..." 
              className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"
            ></textarea>
          </div>

          <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:scale-[1.01] transition-all active:scale-[0.98]">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
</section>