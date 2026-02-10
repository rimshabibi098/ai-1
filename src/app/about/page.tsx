{/* --- ABOUT SECTION --- */}
<section id="about" className="py-24 bg-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">
    <div className="flex flex-col lg:flex-row items-center gap-16">
      
      {/* Left Side: Visuals */}
      <div className="lg:w-1/2 relative">
        <div className="absolute -top-4 -left-4 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-8 right-10 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        
        <img 
          src="https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&q=80&w=800" 
          alt="AI Neural Network Concept" 
          className="relative rounded-2xl shadow-2xl z-10 grayscale hover:grayscale-0 transition duration-500"
        />
        
        {/* Experience Badge */}
        <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-xl shadow-xl z-20 hidden md:block">
          <p className="text-4xl font-bold">5+</p>
          <p className="text-sm">Years of AI <br/> Research</p>
        </div>
      </div>

      {/* Right Side: Content */}
      <div className="lg:w-1/2">
        <h2 className="text-blue-600 font-semibold tracking-wide uppercase mb-2">Our Mission</h2>
        <h3 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
          Pioneering the boundary between <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Human Logic and Machine Intelligence.</span>
        </h3>
        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
          In this AI course project, we explore how neural networks can be integrated into modern web architectures. 
          Our focus lies in creating responsive, high-performance interfaces that handle complex data processing 
          without sacrificing user experience.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6 border-t border-slate-100 pt-8">
          <div>
            <h4 className="text-2xl font-bold text-slate-900">99.9%</h4>
            <p className="text-slate-500 text-sm uppercase tracking-wider">Uptime Reliability</p>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-slate-900">24/7</h4>
            <p className="text-slate-500 text-sm uppercase tracking-wider">Autonomous Monitoring</p>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-slate-900">10ms</h4>
            <p className="text-slate-500 text-sm uppercase tracking-wider">API Latency</p>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-slate-900">Secure</h4>
            <p className="text-slate-500 text-sm uppercase tracking-wider">End-to-End Encryption</p>
          </div>
        </div>
      </div>
      
    </div>
  </div>
</section>