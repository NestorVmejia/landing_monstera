import Navbar from "@/components/navbar";
import Experience from "@/components/experience";
import FeaturedMenu from "@/components/FeaturedMenu";
import Gallery from "@/components/Gallery";
import Workshops from "@/components/Workshops";
import Instagram from "@/components/Instagram";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#111111] text-white h-screen">

      <Navbar />

      <section id="menu" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* background image */}
        <div className="absolute inset-0 bg-cover bgcenter"
          style={{
            backgroundImage:
            "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop')",
          }}/>
          {/* dark overlay */}
          <div className="absolute inset-0 bg-black/60" />
          {/*  hero content*/}
          <div className="relative z-10 text-center px-4">
            <h1 className="text-7xl md:text-9xl tracking-[10px]">MONSTERA</h1>
            <p className="mt-6 text-gray-300 text-lg tracking-[3px] uppercase">
              Coffee • Bakery • Cocktails 
            </p>
            <div className="mt-10 flex gap-6 justify-center">
              <button className="px-8 py-4 border border-white/30 hover:bg-white hover:text-black transition duration-500 tracking-[3px] uppercase text-sm">
                Explore Menu
              </button>
              <button 
              className="
              px-8 
              py-4 
              bg-white 
              text-black 
              hover:bg-gray-400 
              transition 
              duration-200 
              tracking-[3px] 
              uppercase 
              text-sm">
                Visit Us
              </button>
            </div>
          </div>
      </section>

      <Experience />
      <FeaturedMenu />
      <Gallery/>
      <Workshops/>
      <Instagram/>
      <Footer/>

    </main>
  );
}