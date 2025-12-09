"use client";

import FooterPage from '@/app/(auth)/footer/page'
import PageHeader from '@/app/(auth)/header/page'
import React from 'react'
import { motion } from 'framer-motion'
import HeroSection from '@/components/hero/mainHero';
import Survice from '@/components/survices/survice';
import ContactForm from '@/components/hero/contruct';
import ReviewSection from '@/components/page/rivew';
import Ridairect from '@/components/hero/ridairect';

function Index() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
    
      <HeroSection />
      <Ridairect />
      <Survice />
      <ContactForm />
      <ReviewSection />

   
    </motion.div>
  )
}

export default Index
