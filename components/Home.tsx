import React from 'react';
import Hero from './Hero';
import RevealOnScroll from './RevealOnScroll';
import { Leaf, Award, Clock, Phone, ArrowRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="overflow-x-hidden w-full bg-white">
      {/* 1. Hero Section */}
      <Hero onNavigate={onNavigate} />

      {/* 2. Intro / Welcome Section */}
      <section className="py-20 md:py-32 bg-white w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <RevealOnScroll direction="right" duration={1200}>
              <div className="relative group mx-4 md:mx-0">
                {/* Decorative rounded frame */}
                <div className="absolute -top-6 -left-6 md:-top-8 md:-left-8 w-full h-full border-2 border-primary-100 z-0 rounded-[3rem] md:rounded-[4rem]"></div>
                
                <div className="relative z-10 overflow-hidden shadow-2xl rounded-[2.5rem] md:rounded-[3.5rem]">
                  <img 
                    src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/jylucoewjpunvvwuit38.jpg" 
                    alt="Gepflegter Garten" 
                    className="w-full h-[350px] md:h-[600px] object-cover hover:scale-105 transition-transform duration-[2000ms] ease-out"
                  />
                </div>
                
                {/* Floating Stat Box - Visible on Mobile now */}
                <div className="absolute -bottom-6 -right-2 md:-bottom-10 md:-right-10 bg-primary-950 p-6 md:p-8 shadow-xl z-20 animate-float w-56 md:w-64 rounded-[2rem] md:rounded-[2.5rem]">
                  <p className="font-heading font-bold text-4xl md:text-5xl text-accent mb-2">10+</p>
                  <div className="h-1 w-12 bg-white/20 mb-2 rounded-full"></div>
                  <p className="text-gray-300 font-medium uppercase tracking-widest text-[10px] md:text-xs">Jahre Erfahrung<br/>in Detmold</p>
                </div>
              </div>
            </RevealOnScroll>

            {/* Content Side */}
            <div className="pl-0 lg:pl-10 mt-8 lg:mt-0">
              <RevealOnScroll direction="up" delay={200}>
                <span className="text-accent font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Der Wundergarten</span>
              </RevealOnScroll>
              
              <RevealOnScroll direction="up" delay={300}>
                <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-primary-950 mb-8 leading-[1.1]">
                  Natur in <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-900 to-primary-800">Perfektion.</span>
                </h2>
              </RevealOnScroll>
              
              <RevealOnScroll direction="up" delay={400}>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
                  Bei uns liegt Ihr Gartenbauprojekt immer in den richtigen Händen. Unser Service umfasst sämtliche Projektphasen von der Planung bis zur Pflege. 
                </p>
              </RevealOnScroll>
              
              <RevealOnScroll direction="up" delay={500}>
                <p className="text-lg text-gray-600 mb-10 leading-relaxed font-light">
                  Wir verzichten auf Spielereien und setzen auf klare Linien, hochwertige Materialien und fachgerechte Ausführung.
                </p>
              </RevealOnScroll>
              
              <RevealOnScroll direction="up" delay={600}>
                <div className="flex flex-col sm:flex-row gap-6">
                  <button 
                    onClick={() => onNavigate('philosophy')}
                    className="px-10 py-4 bg-primary-950 text-white font-bold uppercase tracking-widest hover:bg-accent hover:scale-105 transition-all duration-300 shadow-lg text-xs md:text-sm rounded-full text-center"
                  >
                    Über Uns
                  </button>
                  <button 
                    onClick={() => onNavigate('services')}
                    className="px-10 py-4 border border-primary-950 text-primary-950 font-bold uppercase tracking-widest hover:bg-primary-50 hover:scale-105 transition-all duration-300 text-xs md:text-sm rounded-full text-center"
                  >
                    Portfolio
                  </button>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Teaser Grid */}
      <section className="py-20 md:py-32 bg-primary-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-xl">
               <RevealOnScroll direction="up">
                 <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-primary-950 mb-4">Leistungsspektrum</h2>
               </RevealOnScroll>
               <RevealOnScroll direction="up" delay={100}>
                 <p className="text-gray-600 text-lg font-light">Alles aus einer Hand für Ihren Traumgarten. Professionell, zuverlässig, hochwertig.</p>
               </RevealOnScroll>
            </div>
            <RevealOnScroll direction="left" delay={200} className="w-full md:w-auto mt-8 md:mt-0">
              <button 
                onClick={() => onNavigate('services')}
                className="flex items-center gap-2 text-primary-950 hover:text-accent transition-colors font-bold uppercase tracking-widest text-sm border-b-2 border-primary-950 pb-1 hover:border-accent"
              >
                Alle Leistungen <ArrowRight className="w-4 h-4" />
              </button>
            </RevealOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Service 1 */}
            <RevealOnScroll delay={100} duration={800} className="h-full">
              <div className="group bg-white shadow-soft hover:shadow-2xl transition-all duration-500 ease-out cursor-pointer h-full flex flex-col rounded-[2.5rem]" onClick={() => onNavigate('services')}>
                <div className="h-64 overflow-hidden relative rounded-t-[2.5rem]">
                  <img 
                    src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851393/gjngt0698sfvl0mcw1qo.jpg" 
                    alt="Gartenneugestaltung" 
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                </div>
                <div className="p-10 flex-grow flex flex-col justify-between relative border-b-4 border-transparent group-hover:border-accent transition-all rounded-b-[2.5rem]">
                  <div>
                     <h3 className="text-2xl font-bold text-primary-950 mb-4 font-heading group-hover:text-accent transition-colors">Neugestaltung</h3>
                     <p className="text-gray-600 mb-6 leading-relaxed font-light">
                       Vom Entwurf bis zur Realisation. Wir verwandeln Flächen in Lebensräume.
                     </p>
                  </div>
                  <div className="flex items-center text-primary-950 font-bold text-xs uppercase tracking-widest group-hover:text-accent transition-colors">
                    Details <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            {/* Service 2 */}
            <RevealOnScroll delay={300} duration={800} className="h-full">
              <div className="group bg-white shadow-soft hover:shadow-2xl transition-all duration-500 ease-out cursor-pointer h-full flex flex-col rounded-[2.5rem]" onClick={() => onNavigate('services')}>
                <div className="h-64 overflow-hidden relative rounded-t-[2.5rem]">
                  <img 
                    src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/sfzt1hi9wtl2uziwrlba.jpg" 
                    alt="Gartenpflege" 
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                </div>
                <div className="p-10 flex-grow flex flex-col justify-between relative border-b-4 border-transparent group-hover:border-accent transition-all rounded-b-[2.5rem]">
                   <div>
                      <h3 className="text-2xl font-bold text-primary-950 mb-4 font-heading group-hover:text-accent transition-colors">Pflege & Erhalt</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed font-light">
                         Fachgerechter Schnitt, Rasenpflege und saisonale Arbeiten für dauerhafte Schönheit.
                      </p>
                   </div>
                   <div className="flex items-center text-primary-950 font-bold text-xs uppercase tracking-widest group-hover:text-accent transition-colors">
                    Details <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            {/* Service 3 */}
            <RevealOnScroll delay={500} duration={800} className="h-full">
              <div className="group bg-white shadow-soft hover:shadow-2xl transition-all duration-500 ease-out cursor-pointer h-full flex flex-col rounded-[2.5rem]" onClick={() => onNavigate('services')}>
                <div className="h-64 overflow-hidden relative rounded-t-[2.5rem]">
                  <img 
                    src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/fao0mc9zv1od0ft36wqb.jpg" 
                    alt="Pflasterarbeiten" 
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                </div>
                <div className="p-10 flex-grow flex flex-col justify-between relative border-b-4 border-transparent group-hover:border-accent transition-all rounded-b-[2.5rem]">
                  <div>
                     <h3 className="text-2xl font-bold text-primary-950 mb-4 font-heading group-hover:text-accent transition-colors">Stein & Bau</h3>
                     <p className="text-gray-600 mb-6 leading-relaxed font-light">
                       Terrassen, Wege und Mauern. Präzise Handwerkskunst mit Natur- und Betonstein.
                     </p>
                  </div>
                  <div className="flex items-center text-primary-950 font-bold text-xs uppercase tracking-widest group-hover:text-accent transition-colors">
                    Details <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* NEW SECTION: Project Gallery - Rounded Grid - Fixed Overlapping */}
      <section className="py-20 md:py-32 bg-primary-950 text-white w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
                <RevealOnScroll direction="up">
                  <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Referenzen</span>
                </RevealOnScroll>
                <RevealOnScroll direction="up" delay={150}>
                  <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white">Unsere Handschrift</h2>
                </RevealOnScroll>
            </div>

            {/* Masonry-style Grid - Fixed heights to prevent overlap */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Large Main Image - Takes 2 cols and approx 2 rows height */}
                <div className="md:col-span-2">
                    <RevealOnScroll delay={0} className="h-full">
                        <div className="relative group overflow-hidden cursor-pointer rounded-[2rem] h-[400px] md:h-[600px]">
                            <img src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/ti1qqxtiodabgwdwu84g.jpg" className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" alt="Luxus Villa Garten" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-[2rem]">
                                <span className="text-white border-2 border-white px-8 py-3 uppercase tracking-widest font-bold text-sm rounded-full hover:bg-white hover:text-primary-950 transition-colors">Villenpark Detmold</span>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>
                
                {/* Right Column with 2 stacked images */}
                <div className="flex flex-col gap-6">
                    {/* Side Image Top */}
                    <div className="flex-1">
                        <RevealOnScroll delay={200} className="h-full">
                            <div className="relative group overflow-hidden cursor-pointer rounded-[2rem] h-[250px] md:h-[288px]">
                                <img src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851395/rmk76pbmvzcofo6saheo.jpg" className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" alt="Weggestaltung" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-[2rem]">
                                    <span className="text-white border-2 border-white px-6 py-2 uppercase tracking-widest font-bold text-xs rounded-full hover:bg-white hover:text-primary-950 transition-colors">Weggestaltung</span>
                                </div>
                            </div>
                        </RevealOnScroll>
                    </div>

                    {/* Side Image Bottom */}
                    <div className="flex-1">
                        <RevealOnScroll delay={400} className="h-full">
                            <div className="relative group overflow-hidden cursor-pointer rounded-[2rem] h-[250px] md:h-[288px]">
                                <img src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/enprvf0scztoxj2lvmad.jpg" className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" alt="Poolanlage" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-[2rem]">
                                    <span className="text-white border-2 border-white px-6 py-2 uppercase tracking-widest font-bold text-xs rounded-full hover:bg-white hover:text-primary-950 transition-colors">Pool & Wasser</span>
                                </div>
                            </div>
                        </RevealOnScroll>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* 4. Why Us - Modern List with Staggered Entry */}
      <section className="py-20 md:py-32 bg-white w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               <div className="order-2 lg:order-1">
                   <RevealOnScroll direction="up">
                        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-primary-950 mb-8">Warum Der Wundergarten?</h2>
                   </RevealOnScroll>
                   
                   <div className="space-y-8">
                       <RevealOnScroll direction="left" delay={100}>
                           <div className="flex gap-6 group">
                               <div className="w-16 h-16 bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors duration-300 rounded-full">
                                   <Award className="w-7 h-7 text-primary-950 group-hover:text-white transition-colors" />
                               </div>
                               <div>
                                   <h4 className="text-xl font-bold text-primary-950 mb-2">Qualität ohne Kompromisse</h4>
                                   <p className="text-gray-600 font-light">Wir verwenden nur hochwertige Materialien und arbeiten nach neuesten Standards.</p>
                               </div>
                           </div>
                       </RevealOnScroll>
                       
                       <RevealOnScroll direction="left" delay={200}>
                           <div className="flex gap-6 group">
                               <div className="w-16 h-16 bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors duration-300 rounded-full">
                                   <Clock className="w-7 h-7 text-primary-950 group-hover:text-white transition-colors" />
                               </div>
                               <div>
                                   <h4 className="text-xl font-bold text-primary-950 mb-2">Verbindliche Planung</h4>
                                   <p className="text-gray-600 font-light">Termintreue und transparente Kommunikation sind für uns selbstverständlich.</p>
                               </div>
                           </div>
                       </RevealOnScroll>
                       
                       <RevealOnScroll direction="left" delay={300}>
                           <div className="flex gap-6 group">
                               <div className="w-16 h-16 bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors duration-300 rounded-full">
                                   <Leaf className="w-7 h-7 text-primary-950 group-hover:text-white transition-colors" />
                               </div>
                               <div>
                                   <h4 className="text-xl font-bold text-primary-950 mb-2">Nachhaltige Konzepte</h4>
                                   <p className="text-gray-600 font-light">Wir achten auf insektenfreundliche Bepflanzung und ökologische Materialien.</p>
                               </div>
                           </div>
                       </RevealOnScroll>
                   </div>
               </div>
               
               <div className="order-1 lg:order-2">
                   <RevealOnScroll direction="right" delay={200}>
                       <div className="relative h-[400px] md:h-[500px]">
                            <img src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766852694/szeldphurznkrt4rkspk.jpg" alt="Qualitätsarbeit" className="w-full h-full object-cover shadow-sharp rounded-[3rem] hover:scale-[1.02] transition-transform duration-700" />
                       </div>
                   </RevealOnScroll>
               </div>
           </div>
        </div>
      </section>

      {/* 5. Call to Action */}
      <section className="py-20 md:py-24 bg-primary-950 relative w-full overflow-hidden">
         <div className="absolute inset-0 opacity-20" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')"}}></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
           <RevealOnScroll direction="up">
               <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6">Ihr Projekt beginnt hier.</h2>
           </RevealOnScroll>
           <RevealOnScroll direction="up" delay={200}>
               <p className="text-lg md:text-xl text-gray-300 mb-12 font-light">
                 Lassen Sie uns gemeinsam etwas Einzigartiges schaffen. Vereinbaren Sie jetzt einen unverbindlichen Beratungstermin vor Ort.
               </p>
           </RevealOnScroll>
           <RevealOnScroll direction="up" delay={400}>
               <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <button 
                    onClick={() => onNavigate('contact')}
                    className="px-12 py-5 bg-accent text-white font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-primary-950 transition-colors rounded-full hover:scale-105 transform duration-300"
                  >
                    Termin vereinbaren
                  </button>
                  <a 
                    href="tel:0523265024"
                    className="px-12 py-5 border border-white text-white font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-primary-950 transition-colors flex items-center justify-center gap-3 rounded-full hover:scale-105 transform duration-300"
                  >
                    <Phone className="w-4 h-4" /> 05232 / 65024
                  </a>
               </div>
           </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};

export default Home;