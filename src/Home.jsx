import About from "./About";
import Blogs from "./Blogs";
import Contact from "./Contact";
import Counter from "./Counter";
import Project from "./Project";
import Services from "./Services";
import Skills from "./Skills";
import { useEffect, useState } from "react";


const sections = ["home","about" ,"skills", "services", "projects","blogs", "contact"];

function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

 const [showFirst, setShowFirst] = useState(true);
   const [menuOpen, setMenuOpen] = useState(false);
   const getLinkClasses = (id) => {
  if (active === id) {
    return "text-green-700 underline underline-offset-8 decoration-2";
  }
  if (scrolled) {
    // scrolled -> dark text everywhere
    return "text-black hover:text-green-700";
  }
  // not scrolled -> default is dark (md and below), but on lg (transparent) show white
  return "text-black lg:text-black hover:text-green-700";
};


  useEffect(() => {
    const interval = setInterval(() => {
      setShowFirst((prev) => !prev);
    },3000);

    return () => clearInterval(interval); 
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 } 
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
     setMenuOpen(false);
  }
  return (

    <div className="font-sans overflow-hidden">
    
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300
        ${scrolled ? "bg-white shadow-md" : "bg-white lg:bg-transparent lg:shadow-none"}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <span className={`${scrolled ? "text-black" : "text-black lg:text-black"} text-2xl font-bold font-serif`}>
            RAMAL
          </span>
        </div>

        <ul className="hidden lg:flex items-center gap-8 font-bold text-lg">
          {sections.map((id) => (
            <li key={id}>
              <button
                onClick={() => { scrollTo(id); setMenuOpen(false); }}
                className={`transition-all duration-300 ${getLinkClasses(id)}`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="lg:hidden text-2xl font-bold"
          onClick={() => setMenuOpen((s) => !s)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Menu" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-md z-40">
          <ul className="flex flex-col items-center space-y-4 py-4 font-bold text-lg">
            {sections.map((id) => (
              <li key={id}>
                <button
                  onClick={() => { scrollTo(id); setMenuOpen(false); }}
                  className={`transition-all duration-300 ${active === id ? "text-green-700 underline underline-offset-8" : "text-black hover:text-green-700"}`}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
 


<section id="home" className="h-screen relative overflow-hidden">
        <img
        src="Free-Powerpoint-Backgrounds-Template-Green-and-White.jpg"
alt="Background"
        className="md:w-[1000px] lg:w-full h-full object-cover   absolute inset-0 -z-10"
      />


      {showFirst ? (
        <div className="absolute inset-0 flex flex-col lg:ml-36 md:ml-10 sm:ml-10 ml-4 lg:mt-[250px] md:mt-[250px] sm:mt-[190px] mt-[190px] transition-all duration-700">
          <h1 className="text-[19px] font-bold text-green-800">
            HELLO! THIS IS RAMAL
          </h1>
          <h1 className="lg:text-7xl text-5xl mt-2 font-bold">
            Creative Designer & <br />
            <span className="text-green-900">Web Developer</span>
          </h1>

          <div className="flex mt-8 gap-3">
            <button className="border p-2 font-medium rounded-xl bg-green-800 text-white text-[19px]">
              Hire me
            </button>
            <button className="border p-2 font-bold hover:bg-green-900 hover:text-white border-green-900 rounded-xl text-green-900">
              Download CV
            </button>
          </div>

          <div className="relative">
            <img
              className="w-[400px] h-[600px] absolute lg:right-52 md:right-0 -bottom-44   lg:block md:block sm:hidden hidden "
              src="0296aaf3df0117e895d553f33c6ef77a-removebg-preview.png"
              alt="Profile"
            />
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col lg:ml-36 md:ml-10 sm:ml-10 ml-4 lg:mt-[250px] md:mt-[250px] sm:mt-[190px] mt-[190px] transition-all duration-700">
          <h1 className="text-[19px]  font-bold text-green-800">
            WELCOME TO MY PORTFOLIO
          </h1>
          <h1 className="lg:text-7xl text-5xl mt-2 font-bold ">
            I am <span className="text-green-900 ">Ramal</span>.This is<br />
          my favourite work.
          </h1>

          <div className="flex mt-8 gap-3">
            <button className="border p-2 font-medium rounded-xl bg-green-800 text-white text-[19px]">
              Hire me
            </button>
            <button className="border p-2 font-bold hover:bg-green-900 hover:text-white border-green-900 rounded-xl text-green-900">
              Download CV
            </button>
          </div>

          <div className="relative">
            <img
              className="w-[800px] h-[600px] absolute lg:right-24 md:right-0  -bottom-44 lg:block md:block sm:hidden hidden  "
              src="public/istockphoto-497683995-612x612-removebg-preview.png"
            
              alt="Second Section" />

          </div>
        </div>
      )}
    </section>

    <div className="w-full lg:h-[250px] md:h-[200px] sm:h-[600px] h-[450px] bg-green-50">
      <div className="lg:flex md:flex md:flex-row sm:flex flex-col gap-12 ">

    
        <div className="flex gap-3 pt-3 ml-8 ">
          <img
            className="w-16 h-16 border rounded-full bg-lime-700 p-2 lg:mt-14  md:mt-14 sm:mt-4 mt-4 lg:ml-36 md:ml-5"
            src="src/redeem_50dp_FFFFFF_FILL0_wght200_GRAD0_opsz48 - Copy.png"
            alt="Projects"
          />
          <div className="flex flex-col ">
            <h1 className="text-4xl  lg:mt-12 md:mt-12 sm:mt-4 mt-4  font-bold">
              <Counter target={150} />
            </h1>
            <p className="text-lime-800 ml-2 font-medium text-[17px]">
              PROJECT COMPLETE
            </p>
          </div>
        </div>

        
        <div className="flex lg:mt-3 md:mt-3 sm:mt-8 mt-8  ml-8">
          <img
            className="w-16 h-16 border rounded-full bg-lime-700 p-2 lg:mt-14  md:mt-14 sm:mt-4 mt-4"
            src="src/partner_heart_50dp_FFFFFF_FILL0_wght200_GRAD0_opsz48.png"
            alt="Clients"
          />
          <div className="flex flex-col">
            <h1 className="text-4xl ml-2 lg:mt-12 md:mt-12 sm:mt-4 mt-4 font-bold">
              <Counter target={87} />+
            </h1>
            <p className="text-lime-800 ml-2 font-medium text-[17px]">
              HAPPY CLIENTS
            </p>
          </div>
        </div>

        
        <div className="flex  lg:mt-3 md:mt-3 sm:mt-8 mt-8 ml-8">
          <img
            className="w-16 h-16 border rounded-full bg-lime-700 p-2 lg:mt-14  md:mt-14 sm:mt-4 mt-4"
            src="src/coffee_50dp_FFFFFF_FILL0_wght200_GRAD0_opsz48.png"
            alt="Coffee"
          />
          <div className="flex flex-col">
            <h1 className="text-4xl ml-2 lg:mt-12 md:mt-12 sm:mt-4 mt-4  font-bold">
              <Counter target={100} />
            </h1>
            <p className="text-lime-800 ml-2 font-medium text-[17px]">
              CUPS OF COFFEE
            </p>
          </div>
        </div>

        <div className="flex  lg:mt-3 md:mt-3 sm:mt-8 mt-8 ml-8">
          <img
            className="w-16 h-16 border rounded-full bg-lime-700 p-2 lg:mt-14  md:mt-14 sm:mt-4 mt-4"
            src="src/event_available_50dp_FFFFFF_FILL0_wght200_GRAD0_opsz48.png"
            alt="Experience"
          />
          <div className="flex flex-col">
            <h1 className="text-4xl ml-2 lg:mt-12 md:mt-12 sm:mt-4 mt-4  font-bold">
              <Counter target={2} />
            </h1>
            <p className="text-lime-800 ml-2 font-medium text-[17px]">
              YEARS EXPERIENCED
            </p>
          </div>
        </div>

      </div>
    </div>

                
        <About/>
        <Skills/>
        <Services/>
        <Project/>
        <Blogs/>
        <Contact/>
        </div>
        
    );
};


export default Home;