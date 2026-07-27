import React, { useEffect } from "react";
import { motion } from "framer-motion";
import LandingNavigation from "@/components/landing/LandingNavigation";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";
import SEO from "@/components/common/SEO";

const LandingPage = () => {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <>
      <SEO
        title="MobDoc - AI-Powered Life-Changing App Documentation Generator | Automate Your Documentation"
        description="Spend less time writing documentation and more time building apps. MobDoc uses AI to automatically generate and maintain documentation for your Life-Changing applications, keeping it accurate as your project evolves"
        ogUrl="https://mobdoc.online/"
        canonical="https://mobdoc.online/"
      />
      <motion.div
        className="min-h-screen overflow-x-hidden bg-white text-slate-900 antialiased selection:bg-indigo-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <LandingNavigation />
        <Hero />
        <Features />
        <Footer />
      </motion.div>
    </>
  );
};

export default LandingPage;