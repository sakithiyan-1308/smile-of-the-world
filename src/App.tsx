/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, User, ChevronDown, Facebook, Twitter, Instagram, Mail, ArrowRight, X } from 'lucide-react';
import ImageTrail from './components/ImageTrail';
import CircularGallery from './components/CircularGallery';
import ReflectiveCard from './components/ReflectiveCard';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-serif tracking-wider">Smile of the World</h1>
            </div>
            <nav className="hidden lg:flex space-x-6 xl:space-x-8">
              <a href="#" className="text-sm hover:text-gray-300 transition-colors">Home</a>
              <a href="#services" className="text-sm hover:text-gray-300 transition-colors">Our Services</a>
              <a href="#portfolio" className="text-sm hover:text-gray-300 transition-colors">Case Portfolio</a>
              <a href="#after-smile" className="text-sm hover:text-gray-300 transition-colors">After Smile</a>
              <a href="#testimonials" className="text-sm hover:text-gray-300 transition-colors">Testimonials</a>
              <a href="#contact" className="text-sm hover:text-gray-300 transition-colors">Contact Us</a>
            </nav>
            <div className="hidden lg:flex items-center">
              <button className="flex items-center space-x-2 text-sm hover:text-gray-300 transition-colors">
                <User className="w-5 h-5" />
                <span>Log In</span>
              </button>
            </div>
            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-zinc-900 border-b border-white/10">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#" className="block px-3 py-2 text-base hover:bg-zinc-800 rounded-md">Home</a>
              <a href="#services" className="block px-3 py-2 text-base hover:bg-zinc-800 rounded-md">Our Services</a>
              <a href="#portfolio" className="block px-3 py-2 text-base hover:bg-zinc-800 rounded-md">Case Portfolio</a>
              <a href="#after-smile" className="block px-3 py-2 text-base hover:bg-zinc-800 rounded-md">After Smile</a>
              <a href="#testimonials" className="block px-3 py-2 text-base hover:bg-zinc-800 rounded-md">Testimonials</a>
              <a href="#contact" className="block px-3 py-2 text-base hover:bg-zinc-800 rounded-md">Contact Us</a>
              <button className="flex items-center space-x-2 w-full px-3 py-2 text-base hover:bg-zinc-800 rounded-md">
                <User className="w-5 h-5" />
                <span>Log In</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative h-screen w-full pt-20">
        <div className="absolute inset-0 bg-zinc-900">
          <picture>
            <source srcSet="/Desktop - 1.png" type="image/png" />
            <img 
              src="/Desktop - 1.png" 
              alt="Smile of the World Hero" 
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
              width="1920"
              height="1080"
              onError={(e) => {
                // Fallback if image not found
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop';
              }}
            />
          </picture>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
      </section>

      {/* Our Story */}
      <section id="about" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-7xl font-serif text-center mb-16 tracking-wide">our story</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-light">
              <p>
                Smile of the World is a specialized orthodontic practice dedicated to providing high-quality orthodontic treatment and care. We offer a range of services including braces, clear aligners, and other orthodontic solutions tailored to meet individual needs.
              </p>
              <p>
                We focus on diagnosis and treatment planning of simple and complex malocclusions, metal and ceramic labial orthodontic appliances, lingual orthodontics, surgical orthodontics, removable and fixed myofunctional appliance therapy, dentofacial orthopedics, clear aligner therapy, and preventive and interceptive orthodontics. Our goal is to create beautiful, healthy smiles and improve the oral health of our patients.
              </p>
              <p>
                At Smile of the World, we believe that every patient deserves exceptional orthodontic care. Our experienced team is committed to providing personalized care to each patient, ensuring that they receive the best possible treatment.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[3/4] rounded-lg overflow-hidden bg-zinc-900 animate-pulse">
                <img 
                  src="/IMG_9895.JPG" 
                  alt="Dr. Amritha Nehru" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width="600"
                  height="800"
                  onLoad={(e) => (e.currentTarget.parentElement?.classList.remove('animate-pulse'))}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-zinc-900 p-6 rounded-lg border border-zinc-800">
                <h3 className="text-xl font-serif italic tracking-wider">- Dr. Amritha Nehru</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-7xl font-serif text-center mb-20 tracking-wide">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Clear Aligners",
                desc: "Clear aligners are a modern, nearly invisible solution for straightening teeth. They are custom-made, removable trays designed to gradually shift teeth into the correct position. Unlike traditional braces, aligners are comfortable and allow you to eat and brush without restrictions. Each set of aligners is replaced every few weeks to continue the alignment process. Clear aligners offer a discreet, convenient way to achieve a confident, perfectly aligned smile.",
                img: "/clear-aligners.jpg"
              },
              {
                title: "Fixed Appliances",
                desc: "Fixed appliances are traditional orthodontic braces used to correct misaligned teeth and bite issues. They consist of brackets attached to the teeth and connected by wires that apply gentle, continuous pressure. This controlled force gradually moves teeth into their proper positions over time. Fixed appliances are highly effective for treating complex alignment and spacing problems. They provide precise control, helping achieve a well-aligned and healthy smile.",
                img: "/OIP.webp"
              },
              {
                title: "Surgical Orthodontics",
                desc: "Surgical orthodontics is used to correct severe jaw misalignment that cannot be treated with braces alone. It combines orthodontic treatment with jaw surgery to improve both function and facial balance. The procedure helps correct issues related to biting, chewing, speaking, and breathing. Braces are usually used before and after surgery to align the teeth properly. Surgical orthodontics provides long-term stability and significantly improves oral health and facial harmony.",
                img: "/OIP_1.webp"
              }
            ].map((service, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden mb-6 rounded-lg bg-zinc-900 animate-pulse">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    width="400"
                    height="300"
                    onLoad={(e) => (e.currentTarget.parentElement?.classList.remove('animate-pulse'))}
                  />
                </div>
                <h3 className="text-3xl font-serif mb-4 text-center">{service.title}</h3>
                <p className="text-gray-400 text-center font-light leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Check Your Smile */}
      <section className="py-24 bg-zinc-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-5xl md:text-7xl font-serif tracking-wide">Check Your Smile</h2>
              <p className="text-gray-400 text-lg font-light leading-relaxed max-w-xl">
                Use our interactive mirror to see your smile up close. Make sure you're ready for your next big moment with a confident, radiant smile.
              </p>
            </div>
            <div className="flex-1 flex justify-center">
              <div style={{ height: '500px', position: 'relative' }}>
                <ReflectiveCard
                  overlayColor="rgba(0, 0, 0, 0.2)"
                  blurStrength={0}
                  glassDistortion={0}
                  metalness={0}
                  roughness={0.05}
                  displacementStrength={0}
                  noiseScale={0.1}
                  specularConstant={0}
                  grayscale={0}
                  color="#ffffff"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Portfolio */}
      <section id="portfolio" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-7xl font-serif text-center mb-16 tracking-wide">Case Portfolio</h2>
          <div style={{ height: '600px', position: 'relative' }} className="bg-zinc-900 rounded-xl overflow-hidden shadow-2xl">
            <CircularGallery 
              items={[
                { image: "/case-portfolio/Bite perfection.jpg", text: "Bite perfection" },
                { image: "/case-portfolio/Functional appliances.jpg", text: "Functional appliances" },
                { image: "/case-portfolio/loops per.jpg", text: "loops per" },
                { image: "/case-portfolio/malalignment of teeth.jpg", text: "malalignment of teeth" },
                { image: "/case-portfolio/orthognathic surgery.jpg", text: "orthognathic surgery" }
              ]}
              bend={3} 
              textColor="#ffffff" 
              borderRadius={0.05} 
              scrollSpeed={2}
              scrollEase={0.05}
            />
          </div>
        </div>
      </section>

      {/* After Smile Section */}
      <section id="after-smile" className="py-24 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-5xl md:text-7xl font-serif text-center mb-8 tracking-wide">After Smile</h2>
          <p className="text-xl text-center font-serif italic text-blue-400 mb-16">Move your mouse to reveal the magic.</p>
          <div style={{ height: '600px', position: 'relative', overflow: 'hidden', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)' }} className="bg-zinc-900 shadow-inner">
            <ImageTrail
              items={[
                '/assest/DSC01183.jpg',
                '/assest/DSC04483.jpg',
                '/assest/DSC04483.jpg',
                '/assest/DSC05343.jpg',
                '/assest/DSC05647.jpg',
                '/assest/DSC05697.jpg'
          
              ]}
              variant={1}
            />
          </div>
        </div>
      </section>

      {/* Academia */}
      <section id="academia" className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-5xl md:text-7xl font-serif text-center mb-8 tracking-wide">Academia</h2>
          <p className="text-xl text-center font-serif italic text-blue-400 mb-8">Built on Knowledge. Driven by Excellence.</p>
          <p className="max-w-3xl mx-auto text-center text-gray-300 font-light leading-relaxed mb-16">
            Rooted in strong academic foundations, our approach to orthodontic care is guided by continuous learning and clinical excellence. We believe that staying updated with the latest research, techniques, and advancements allows us to offer treatment that is not only effective but also safe and future-ready. Our commitment to academics ensures that every smile is shaped with knowledge, precision, and evidence-based care.
          </p>
          
          <div className="mt-20 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-3xl font-serif italic underline decoration-blue-500 underline-offset-8 mb-12">Awards & Achievements</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="aspect-[4/5] bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 shadow-xl group">
                  <img 
                    src="/AWARD_1.jpeg" 
                    alt="Award 1" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523240715630-9918c1381942?q=80&w=2070&auto=format&fit=crop';
                    }}
                  />
                </div>
                <div className="aspect-[4/5] bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 shadow-xl group">
                  <img 
                    src="/AWARD_2.jpeg" 
                    alt="Award 2" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Exposure */}
      <section id="exposure" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-7xl font-serif text-center mb-16 tracking-wide">Global Exposure</h2>
          <div className="aspect-[21/9] bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 shadow-2xl group">
            <img 
              src="/GOBAL.jpeg" 
              alt="Global Exposure" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=2064&auto=format&fit=crop';
              }}
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-blue-900/20 to-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl md:text-6xl font-serif mb-2">3</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">Years of Experience</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-serif mb-2">100+</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">Smiling Patients</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-serif mb-2">5</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">Master Certifications</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-serif mb-2">2</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">Expert Orthodontists</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-7xl font-serif text-center mb-20 tracking-wide uppercase">Testimonials</h2>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-zinc-800 bg-zinc-900 animate-pulse">
                <img 
                  src="assest/DSC05697.jpg" 
                  alt="Patient" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width="128"
                  height="128"
                  onLoad={(e) => (e.currentTarget.parentElement?.classList.remove('animate-pulse'))}
                />
              </div>
              <blockquote className="text-lg text-gray-300 font-light leading-relaxed italic">
                "I got my braces treatment done at Saveetha Dental by Dr.Amritha Nehru, and I'm extremely satisfied with the experience and care provided by the institution and the staff. I had noticeable spacing between my teeth, and the gaps have reduced significantly. Dr. Siddhant was very polite, explained every step clearly, and made sure I felt comfortable throughout the process. I'm really happy with the transformation."
              </blockquote>
              <div className="text-blue-400 font-serif">- Sai Sreejan</div>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-zinc-800 bg-zinc-900 animate-pulse">
                <img 
                  src="assest/DSC05647.jpg" 
                  alt="Patient" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width="128"
                  height="128"
                  onLoad={(e) => (e.currentTarget.parentElement?.classList.remove('animate-pulse'))}
                />
              </div>
              <blockquote className="text-lg text-gray-300 font-light leading-relaxed italic">
                "I got my braces treatment done at Saveetha Dental by Dr.Amritha Nehru , and I'm extremely satisfied with the experience. I had noticeable spacing between my teeth, and the gaps have reduced significantly. Dr. Siddhant was very polite, explained every step clearly, and made sure I felt comfortable throughout the process. I'm really happy with the results."
              </blockquote>
              <div className="text-blue-400 font-serif">- Hamshitha K</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Focus */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-7xl font-serif text-center mb-20 tracking-wide">Our Focus</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-blue-900/30 flex items-center justify-center border border-blue-500/30">
                <User className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-serif">You, Before the Treatment</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Before we plan aligners or braces, we focus on you — your comfort, your concerns, and your lifestyle. Every smile journey begins with listening, understanding, and making you feel completely at ease.
              </p>
            </div>
            
            <div className="text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-blue-900/30 flex items-center justify-center border border-blue-500/30">
                <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-serif">Precision with Compassion</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                We combine advanced orthodontic technology with a gentle, patient-first approach. Every step is carefully planned, clearly explained, and thoughtfully executed — so your treatment feels smooth, predictable, and reassuring.
              </p>
            </div>
            
            <div className="text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-blue-900/30 flex items-center justify-center border border-blue-500/30">
                <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-serif">Smiles That Last a Lifetime</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Our focus goes beyond straight teeth. We work towards healthy bites, confident smiles, and results that feel natural and last for years — because a beautiful smile should grow with you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-zinc-950 pt-24 pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 mb-16">
            <div>
              <h2 className="text-4xl font-serif mb-8">Get in Touch</h2>
              <div className="flex space-x-4 mb-12">
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-blue-400 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-pink-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-green-500 transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              <p className="text-gray-500 text-sm">© 2025 Smile of the World</p>
            </div>
            
            <div>
              <form className="space-y-6">
                <div>
                  <input 
                    type="text" 
                    placeholder="Name" 
                    className="w-full bg-transparent border-b border-zinc-700 py-3 px-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Email" 
                    className="w-full bg-transparent border-b border-zinc-700 py-3 px-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Message" 
                    rows={4}
                    className="w-full bg-transparent border-b border-zinc-700 py-3 px-2 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  ></textarea>
                </div>
                <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors flex items-center">
                  Submit <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
