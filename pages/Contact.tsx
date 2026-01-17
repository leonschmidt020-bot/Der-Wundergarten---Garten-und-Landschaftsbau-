import React from 'react';
import { Phone, Mail, MapPin, Smartphone, Send, ExternalLink } from 'lucide-react';
import { contactHeader, contactContent } from '../data/pages/contact';
import { contactInfo } from '../data/general';

const Contact: React.FC = () => {
  return (
    <section className="min-h-[calc(100vh-6rem)] bg-white animate-fade-in w-full">
      {/* Hero Header for Contact */}
      <div className="bg-primary-950 py-20 px-4 sm:px-6 lg:px-8 text-white rounded-b-[4rem]">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block bg-white/10 backdrop-blur-md px-4 py-2 rounded-full inline-block">{contactHeader.badge}</span>
          <h2 className="text-4xl font-extrabold text-white font-heading">{contactHeader.title}</h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Info Section */}
          <div className="space-y-12">
              <div>
                  <h3 className="text-2xl font-bold text-primary-950 mb-8 font-heading">{contactContent.intro.title}</h3>
                  <p className="text-gray-600 mb-8 font-light leading-relaxed">
                      {contactContent.intro.text}
                  </p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <a 
                  href={contactInfo.address.mapsLink}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-start p-8 border border-gray-100 hover:border-accent transition-colors bg-white shadow-soft rounded-[2rem] group cursor-pointer"
                >
                  <MapPin className="w-8 h-8 text-accent shrink-0 mt-1" />
                  <div className="ml-6 flex-grow">
                    <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Adresse (Route planen)</h4>
                        <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-accent transition-colors" />
                    </div>
                    <p className="text-primary-950 font-medium text-lg group-hover:text-accent transition-colors">
                      Der Wundergarten<br/>
                      {contactInfo.address.street}<br/>
                      {contactInfo.address.zipCity}
                    </p>
                  </div>
                </a>

                <div className="flex items-start p-8 border border-gray-100 hover:border-accent transition-colors bg-white shadow-soft rounded-[2rem]">
                  <Phone className="w-8 h-8 text-accent shrink-0 mt-1" />
                  <div className="ml-6">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Telefon</h4>
                    <a href={`tel:${contactInfo.phoneClean}`} className="text-primary-950 font-medium hover:text-accent block transition-colors text-xl font-heading">
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start p-8 border border-gray-100 hover:border-accent transition-colors bg-white shadow-soft rounded-[2rem]">
                  <Smartphone className="w-8 h-8 text-accent shrink-0 mt-1" />
                  <div className="ml-6">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Mobil</h4>
                    <a href={`tel:${contactInfo.mobileClean}`} className="text-primary-950 font-medium hover:text-accent block transition-colors text-xl font-heading">
                      {contactInfo.mobile}
                    </a>
                  </div>
                </div>

                <div className="flex items-start p-8 border border-gray-100 hover:border-accent transition-colors bg-white shadow-soft rounded-[2rem]">
                  <Mail className="w-8 h-8 text-accent shrink-0 mt-1" />
                  <div className="ml-6">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">E-Mail</h4>
                    <a href={`mailto:${contactInfo.email}`} className="text-primary-950 font-medium hover:text-accent block transition-colors text-lg">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </div>
          </div>

          {/* Form Section - Rounded Inputs */}
          <div className="bg-primary-50 p-8 lg:p-12 rounded-[3rem]">
             <h3 className="text-2xl font-bold mb-8 text-primary-950 font-heading">{contactContent.form.title}</h3>
             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-2">{contactContent.form.fields.name}</label>
                    <input 
                        type="text" 
                        className="block w-full border border-gray-200 focus:border-accent focus:ring-accent p-4 bg-white rounded-2xl shadow-sm transition-shadow focus:shadow-md outline-none" 
                        placeholder="Ihr Name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-2">{contactContent.form.fields.phone}</label>
                    <input 
                        type="tel" 
                        className="block w-full border border-gray-200 focus:border-accent focus:ring-accent p-4 bg-white rounded-2xl shadow-sm transition-shadow focus:shadow-md outline-none" 
                        placeholder="Ihre Nummer"
                    />
                  </div>
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-2">{contactContent.form.fields.email}</label>
                   <input 
                      type="email" 
                      className="block w-full border border-gray-200 focus:border-accent focus:ring-accent p-4 bg-white rounded-2xl shadow-sm transition-shadow focus:shadow-md outline-none" 
                      placeholder="Ihre E-Mail Adresse"
                   />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-2">{contactContent.form.fields.message}</label>
                   <textarea 
                      rows={5} 
                      className="block w-full border border-gray-200 focus:border-accent focus:ring-accent p-4 bg-white resize-none rounded-2xl shadow-sm transition-shadow focus:shadow-md outline-none"
                      placeholder="Wie können wir Ihnen helfen?"
                   ></textarea>
                </div>
                <button className="w-full flex items-center justify-center gap-2 bg-primary-950 text-white font-bold uppercase tracking-widest py-5 px-6 hover:bg-accent transition-all transform hover:scale-[1.02] rounded-full shadow-lg">
                   <Send className="w-4 h-4" />
                   {contactContent.form.button}
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;