import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center bg-[#0E0F14] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-600/20 blur-[160px] rounded-full" />
      <div className="absolute bottom-[-200px] left-[-200px] w-[500px] h-[500px] bg-pink-500/20 blur-[160px] rounded-full" />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>

            <h1 className="font-extrabold leading-[1.05] tracking-tight text-[48px] sm:text-[58px] lg:text-[64px] mb-8">
              Beautiful
              <br />
              Landing Page
              <br />
              <span>
                Design for You
              </span>
            </h1>

            <p className="text-[#A1A1AA] text-[17px] leading-[1.8] max-w-[500px] mb-10">
              A good design is not only aesthetically pleasing, but also
              functional. It should be able to solve real problems
              while delivering a seamless user experience.
            </p>

            <Link
              to="/signup"
              className="inline-flex items-center justify-center
              px-9 py-3.5 rounded-xl
              font-semibold text-white text-[15px]
              transition-all duration-300
              hover:scale-[1.03]
              hover:shadow-[0_0_30px_rgba(128,84,255,0.35)]"
              style={{
                background:
                  "linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)",
              }}
            >
              Download Template
            </Link>

          </div>

        
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] bg-[#1B1E27] border border-[#2A2D38] rounded-3xl p-8 shadow-2xl backdrop-blur-sm">

              <div className="grid grid-cols-3 gap-5">

                <div className="col-span-2 bg-[#232634] border border-[#2F3240] rounded-2xl h-[150px] flex items-center justify-center">
                  <div className="w-12 h-12 border border-[#3A3D4A] rounded-lg" />
                </div>

                <div className="bg-[#232634] border border-[#2F3240] rounded-2xl h-[150px] flex items-center justify-center">
                  <div className="w-14 h-14 border-2 border-[#FF9898] rounded-full" />
                </div>

                <div className="bg-[#232634] border border-[#2F3240] rounded-2xl h-[120px] flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#FF9898] rounded-full" />
                </div>

                <div className="col-span-2 bg-[#232634] border border-[#2F3240] rounded-2xl h-[120px] flex items-center px-6">
                  <div className="w-full space-y-3">
                    <div className="h-2 bg-[#2F3240] rounded-full w-3/4" />
                    <div className="h-2 bg-[#2F3240] rounded-full w-1/2" />
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
