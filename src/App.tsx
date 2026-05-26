import React, { useState } from "react";
import HeroSection from "./components/HeroSection";
import MarqueeSection from "./components/MarqueeSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import { Mail, ArrowRight, Check, X, Shield, Clock, Copy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "3D Modeling",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("https://formsubmit.co/ajax/anshulgaikwad1924@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          Name: formData.name,
          Email: formData.email,
          Service: formData.service,
          Message: formData.message || "No message provided.",
          _subject: `New Inquiry: ${formData.service} from ${formData.name}`,
          _captcha: "false"
        })
      });

      if (response.ok) {
        setFormSubmitted(true);
      } else {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || "Something went wrong. Please try again.");
      }
    } catch (err: any) {
      console.error("Transmission error:", err);
      setErrorMessage(err.message || "Direct shipment failed. Please try again or check connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="main-scroller"
      className="relative min-h-screen text-[#D7E2EA] font-sans antialiased"
      style={{
        backgroundColor: "#0C0C0C",
        overflowX: "clip",
      }}
    >
      {/* Dynamic Section Ordering */}
      <HeroSection onContactClick={() => setIsContactOpen(true)} />
      
      <MarqueeSection />
      
      <AboutSection onContactClick={() => setIsContactOpen(true)} />
      
      <ServicesSection />
      
      <ProjectsSection />

      {/* Decorative Minimal Footer */}
      <footer className="w-full bg-[#0C0C0C] py-12 border-t border-[#D7E2EA]/10 px-6 select-none font-sans">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-start gap-2 text-left">
            <span className="text-xl font-bold uppercase tracking-wider text-[#D7E2EA]">
              Anshul
            </span>
            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-mono">
              3D Artist & Digital Architect
            </span>
          </div>

          <div className="flex flex-col md:items-end gap-2 text-left md:text-right">
            <p className="text-xs text-[#D7E2EA]/60 leading-relaxed font-light">
              Crafting striking and unforgettable physical and digital dimensions.
            </p>
            <p className="text-[10px] font-mono text-[#D7E2EA]/30 uppercase tracking-widest">
              © {new Date().getFullYear()} Anshul. Built with precision.
            </p>
          </div>
        </div>
      </footer>

      {/* Contact Modal Layer */}
      <AnimatePresence>
        {isContactOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsContactOpen(false);
                setFormSubmitted(false);
              }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 25 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative w-full max-w-lg bg-[#0C0C0C] border-2 border-[#D7E2EA]/30 rounded-[32px] p-6 sm:p-8 md:p-10 z-10 overflow-hidden"
              style={{ boxShadow: "0 25px 50px -12px rgba(181, 1, 167, 0.15)" }}
            >
              <button
                onClick={() => {
                  setIsContactOpen(false);
                  setFormSubmitted(false);
                }}
                className="absolute top-5 right-5 text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-colors focus:outline-none cursor-pointer p-1"
                aria-label="Close form"
              >
                <X className="w-5 h-5" />
              </button>

              {!formSubmitted ? (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#D7E2EA]/10 border border-[#D7E2EA]/20">
                      <Mail className="w-5 h-5 text-[#D7E2EA]" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#D7E2EA]">
                        Start a project
                      </h3>
                      <p className="text-xs text-[#D7E2EA]/60 font-light">
                        Let&apos;s build something incredible.
                      </p>
                    </div>
                  </div>

                  {/* Mailbox Activation Assistant */}
                  <div className="bg-[#141414] border border-[#B600A8]/30 rounded-2xl p-4 mb-5 text-left">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#B600A8]/10 flex items-center justify-center text-[#D7E2EA] border border-[#B600A8]/30 shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-[#b600a8]">!</span>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[#D7E2EA] font-sans">
                          Portfolio Email Activation
                        </h4>
                        <p className="text-[11px] text-[#D7E2EA]/60 leading-relaxed font-light mt-1 mb-3">
                          To receive form requests instantly, you need to active your email once. Click below to trigger the secure activation email directly to <strong className="text-white">anshulgaikwad1924@gmail.com</strong>.
                        </p>
                        <form 
                          action="https://formsubmit.co/anshulgaikwad1924@gmail.com" 
                          method="POST" 
                          target="_blank"
                          className="inline-block"
                        >
                          <input type="hidden" name="action_request" value="Portfolio Setup Contact Activation" />
                          <input type="hidden" name="message" value="This is an automated request to activate the contact form on my portfolio. Please check your email for the confirmation link!" />
                          <input type="hidden" name="_subject" value="Activate Portfolio Messaging" />
                          <input type="hidden" name="_captcha" value="false" />
                          <button 
                            type="submit" 
                            className="px-4 py-2 bg-[#B600A8]/20 hover:bg-[#B600A8] text-white border border-[#B600A8]/50 hover:border-[#B600A8] rounded-xl text-[10px] font-mono uppercase cursor-pointer transition-all duration-200 select-none"
                          >
                            ⚡ Send Activation Email Now
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name-input" className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-mono">
                        Your Name *
                      </label>
                      <input
                        id="name-input"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Anshul Gaikwad"
                        className="w-full bg-[#141414] border border-[#D7E2EA]/20 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-[#B600A8]/80 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email-input" className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-mono">
                        Your Email *
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="anshul@gmail.com"
                        className="w-full bg-[#141414] border border-[#D7E2EA]/20 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-[#B600A8]/80 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Project Type Selector */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="service-select" className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-mono">
                        Project Interest
                      </label>
                      <div className="relative">
                        <select
                          id="service-select"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full bg-[#141414] border border-[#D7E2EA]/20 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] focus:border-[#B600A8]/80 focus:outline-none appearance-none cursor-pointer"
                        >
                          <option value="3D Modeling">3D Modeling</option>
                          <option value="Rendering">3D Photo Rendering</option>
                          <option value="Motion Design">Motion Graphics</option>
                          <option value="Branding">Branding Identity</option>
                          <option value="Web Design">Web Architecture</option>
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-[#D7E2EA]/60">
                          ▼
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message-input" className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-mono">
                        Your Message
                      </label>
                      <textarea
                        id="message-input"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Tell Anshul more about your design vision..."
                        className="w-full bg-[#141414] border border-[#D7E2EA]/20 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-[#B600A8]/80 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {errorMessage && (
                      <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-xl p-3 text-center leading-relaxed font-mono">
                        {errorMessage}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      id="submit-rfq"
                      type="submit"
                      disabled={isSubmitting}
                      className={`mt-3 relative w-full select-none rounded-xl font-medium uppercase tracking-widest text-[#FFFFFF] active:scale-[0.98] transition-transform duration-100 py-3 text-xs md:text-sm flex justify-center items-center gap-2 ${
                        isSubmitting ? "opacity-75 cursor-not-allowed" : "cursor-pointer"
                      }`}
                      style={{
                        background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
                        boxShadow: "0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1",
                        outline: "2px solid white",
                        outlineOffset: "-3px",
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                          <span>Delivering Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-4 w-full max-w-[500px] mx-auto px-1"
                >
                  <div className="w-14 h-14 rounded-full bg-[#B600A8]/15 border-2 border-[#B600A8] flex items-center justify-center mb-4 text-[#D7E2EA] shadow-[0_0_20px_rgba(182,0,168,0.2)]">
                    <Check className="w-7 h-7 text-[#D7E2EA]" />
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-wide text-[#D7E2EA] mb-2 font-sans">
                    Inquiry Transmitted!
                  </h3>
                  <p className="text-xs text-[#D7E2EA]/75 font-light leading-relaxed max-w-sm mb-5">
                    Your form submission has been sent <strong className="text-white">directly from this website</strong> to Anshul's email inbox.
                  </p>
                  
                  <div className="bg-[#141414] border border-[#D7E2EA]/10 rounded-2xl p-4 w-full text-left space-y-2 mb-5 font-mono text-[11px]">
                    <div className="flex justify-between items-center text-[#D7E2EA]/60 border-b border-white/5 pb-2">
                      <span>RECIPIENT:</span>
                      <span className="text-white select-all">anshulgaikwad1924@gmail.com</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-[#D7E2EA]/60">SENDER:</span>
                      <span className="text-white truncate max-w-[200px]">{formData.email}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-[#D7E2EA]/60">PROJECT TYPE:</span>
                      <span className="text-white">{formData.service}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#D7E2EA]/60">DELIVERY METHOD:</span>
                      <span className="text-[#B600A8] font-bold">DIRECT WEBSERVICE</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono text-center mb-6 max-w-xs leading-relaxed">
                    💡 Activation Notice: If this is the first submission, FormSubmit sends a single-click activation link to your inbox.
                  </div>

                  <button
                    onClick={() => {
                      setIsContactOpen(false);
                      setFormSubmitted(false);
                      setFormData({ name: "", email: "", service: "3D Modeling", message: "" });
                    }}
                    className="mt-6 px-6 py-2 border border-[#D7E2EA]/30 rounded-full text-[10px] text-[#D7E2EA] font-mono uppercase hover:border-[#D7E2EA] cursor-pointer transition-colors"
                  >
                    Close Console
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
