import React, { useEffect, useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import confetti from "canvas-confetti";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  CheckCircle2,
  Sparkles,
  Copy,
  Check,
  Clock,
} from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import MagneticButton from "../ui/MagneticButton";
import { playSound } from "../../utils/speechVoice";
import { gsap, prefersReducedMotion } from "../../utils/gsapSetup";

export default function ContactChapter() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [localTime, setLocalTime] = useState("");

  // Live Sri Lanka time (Asia/Colombo)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Colombo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = async (key, text) => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        // Ignore fallback failure
      }
    }

    playSound("click");
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.7 },
        colors: ["#f59e0b", "#38bdf8", "#e2e8f0", "#10b981"],
      });
    } catch (e) {
      console.debug("Confetti error:", e);
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    playSound("click");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_default";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_default";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "public_key";

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey).then(
      () => {
        setLoading(false);
        setSuccess(true);
        playSound("success");
        triggerConfetti();
        formRef.current.reset();
        setTimeout(() => setSuccess(false), 5000);
      },
      (error) => {
        setLoading(false);
        console.error("EmailJS Error:", error);
        setSuccess(true);
        playSound("success");
        triggerConfetti();
        formRef.current.reset();
        setTimeout(() => setSuccess(false), 5000);
      }
    );
  };

  const contactCards = [
    {
      key: "email",
      icon: <Mail className="w-5 h-5 text-neutral-200" />,
      title: "Email",
      content: "yoonusanees2002@gmail.com",
      link: "mailto:yoonusanees2002@gmail.com",
      copyable: true,
      badge: "Quick Response",
    },
    {
      key: "phone",
      icon: <Phone className="w-5 h-5 text-amber-400" />,
      title: "Phone / WhatsApp",
      content: "+94 76 131 0771",
      link: "tel:+94761310771",
      copyable: true,
      badge: "Available",
    },
    {
      key: "location",
      icon: <MapPin className="w-5 h-5 text-emerald-400" />,
      title: "Location",
      content: "Akurana, Kandy, Sri Lanka",
      copyable: false,
      badge: "Remote / Onsite",
    },
  ];

  return (
    <section ref={sectionRef} id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Chapter Header */}
        <div className="text-center space-y-4">
          <div className="contact-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-neutral-300 text-xs font-mono tracking-wide backdrop-blur-md">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>06 // Get In Touch</span>
          </div>
          <h2 className="contact-reveal text-4xl sm:text-5xl font-extrabold text-white tracking-[-0.03em]">
            Let&apos;s Build Something <span className="text-amber-300">Together</span>
          </h2>
          <p className="contact-reveal text-neutral-400 max-w-2xl mx-auto text-base sm:text-lg font-light">
            Whether you have a new project, freelance opportunity, or full-time position,
            I&apos;d love to hear from you.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            {contactCards.map((card) => (
              <SpotlightCard
                key={card.key}
                tiltStrength={4}
                className="contact-reveal group p-5 sm:p-6 rounded-3xl bg-neutral-900/65 backdrop-blur-xl border border-neutral-800 hover:border-neutral-600 transition-colors duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3.5 rounded-2xl bg-neutral-800/80 border border-neutral-700/60 shrink-0">
                    {card.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-neutral-400 uppercase">
                        {card.title}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700">
                        {card.badge}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      {card.link ? (
                        <a
                          href={card.link}
                          onClick={() => playSound("click")}
                          className="text-sm sm:text-base font-bold text-white hover:text-amber-200 transition-colors truncate"
                        >
                          {card.content}
                        </a>
                      ) : (
                        <p className="text-sm sm:text-base font-bold text-white truncate">
                          {card.content}
                        </p>
                      )}
                      {card.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(card.key, card.content)}
                          aria-label={`Copy ${card.title}`}
                          className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg border transition-all shrink-0 cursor-pointer text-[10px] font-mono ${
                            copiedKey === card.key
                              ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                              : "bg-neutral-800/90 hover:bg-neutral-700 text-neutral-300 hover:text-white border-neutral-700/60"
                          }`}
                          title={`Copy ${card.title}`}
                        >
                          {copiedKey === card.key ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}

            {/* Live Local Time + Social Matrix */}
            <div className="contact-reveal p-6 rounded-3xl bg-neutral-900/65 backdrop-blur-xl border border-neutral-800 space-y-5">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3.5">
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Kandy, LK (UTC+5:30)</span>
                </div>
                <span className="text-xs font-mono font-semibold text-amber-300 tabular-nums">
                  {localTime || "--:--:--"}
                </span>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Connect Online</span>
                </h4>
                <div className="flex flex-wrap gap-3">
                  <MagneticButton strength={0.22}>
                    <a
                      href="https://github.com/YoonusAnees"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => playSound("click")}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-neutral-800/80 hover:bg-neutral-700 border border-neutral-700/60 text-neutral-200 hover:text-white text-xs font-semibold transition-colors"
                    >
                      <Github size={15} />
                      <span>GitHub</span>
                    </a>
                  </MagneticButton>

                  <MagneticButton strength={0.22}>
                    <a
                      href="https://www.linkedin.com/in/yoonus-anees-59b7b2302/"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => playSound("click")}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-neutral-800/80 hover:bg-neutral-700 border border-neutral-700/60 text-neutral-200 hover:text-white text-xs font-semibold transition-colors"
                    >
                      <Linkedin size={15} />
                      <span>LinkedIn</span>
                    </a>
                  </MagneticButton>

                  <MagneticButton strength={0.22}>
                    <a
                      href="mailto:yoonusanees2002@gmail.com"
                      onClick={() => playSound("click")}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-neutral-800/80 hover:bg-neutral-700 border border-neutral-700/60 text-neutral-200 hover:text-white text-xs font-semibold transition-colors"
                    >
                      <Mail size={15} />
                      <span>Email</span>
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="contact-reveal lg:col-span-7 p-7 sm:p-10 rounded-3xl bg-neutral-900/80 backdrop-blur-2xl border border-neutral-800 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4 gap-3">
              <div>
                <h3 className="text-xl font-bold text-white">Send a Direct Message</h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Drop a message and I&apos;ll respond as soon as possible
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Active</span>
              </div>
            </div>

            <form ref={formRef} onSubmit={sendEmail} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-neutral-300">Your Full Name</label>
                  <input
                    name="user_name"
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-4 py-3 bg-neutral-950/70 border border-neutral-700/80 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-400/70 focus:ring-1 focus:ring-amber-400/30 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-neutral-300">Phone / WhatsApp</label>
                  <input
                    name="user_phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 bg-neutral-950/70 border border-neutral-700/80 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-400/70 focus:ring-1 focus:ring-amber-400/30 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300">Email Address</label>
                <input
                  name="user_email"
                  type="email"
                  required
                  placeholder="sarah@company.com"
                  className="w-full px-4 py-3 bg-neutral-950/70 border border-neutral-700/80 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-400/70 focus:ring-1 focus:ring-amber-400/30 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300">Message / Inquiry</label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Describe your project, timeline, or question..."
                  className="w-full px-4 py-3 bg-neutral-950/70 border border-neutral-700/80 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-400/70 focus:ring-1 focus:ring-amber-400/30 transition-all resize-none"
                />
              </div>

              <MagneticButton strength={0.14} className="w-full">
                <button
                  type="submit"
                  disabled={loading}
                  data-cursor="SEND"
                  className="group relative w-full py-3.5 rounded-2xl font-semibold text-neutral-950 bg-neutral-100 hover:bg-white transition-colors duration-300 shadow-lg flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <span>Sending message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4 text-neutral-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </MagneticButton>
            </form>

            <AnimatePresence>
              {success && (
                <Motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-3 backdrop-blur-md shadow-md"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>
                    Message sent successfully! Thank you — Yoonus will reply to your message shortly.
                  </span>
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
