// app/claim-2/page.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { Public_Sans } from 'next/font/google';
import Navbar from "@/components/Navbar";
import PhoneButton2 from "@/components/PhoneButton2";
import WaitTimeIndicator from "@/components/WaitTimeIndicator";
import FaqDropdown from "@/components/FaqDropdown";
import Footer from "@/components/Footer";

const publicSans = Public_Sans({ subsets: ['latin'] });

const Claim2Page: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const faqRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing once it becomes visible
        }
      },
      {
        threshold: 0.75, // Trigger when 75% of the element is visible
      }
    );

    if (faqRef.current) {
      observer.observe(faqRef.current);
    }

    return () => {
      if (faqRef.current) {
        observer.unobserve(faqRef.current);
      }
    };
  }, []);

  return (
    <div className={`bg-gray-50 ${publicSans.className}`}>
      <Navbar />
      <section className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center bg-white p-4 max-w-2xl gap-4 mx-auto border border-gray-200 rounded-2xl">
          <h1 className="text-4xl font-bold text-gray-900 text-center">
            Make a Claim
          </h1>
          <p className="text-slate-600 text-center leading-snug">
            Accidents happen, but the claims process shouldn&apos;t be
            stressful. Our dedicated claims handler will be your single point of
            contact throughout your claim, until you&apos;re back on the road in
            your own vehicle.
          </p>
          <p className="text-sm text-slate-600 text-center">
            We&apos;re here for you: 8 AM to 8 PM, 7 Days a Week.
          </p>
          <div className="w-full h-[1px] bg-gray-200"></div>
          <PhoneButton2 phoneNumber="03333442349" showIcon={true} hiddenPhoneNumber="0333 344 2329">
            Start a Claim
          </PhoneButton2>
          <WaitTimeIndicator textColor="#475569" />
          <p className="text-slate-600 leading-snug text-center">
            You&apos;ll receive expert help with no excess fees, same-day
            replacement vehicles, and a dedicated UK-based team ready to guide
            you every step of the way.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="flex flex-col max-w-2xl gap-6 mx-auto">
          <div className="flex flex-col gap-2" ref={faqRef} style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}>
            <h2 className="text-3xl font-bold text-gray-900">FAQ</h2>
            <p className="text-slate-600 leading-snug">
              Everything you need to know about your claim.
            </p>
          </div>
          <div className="w-full h-[1px] bg-gray-200"></div>
          <div className="flex flex-col gap-1.5">
            <FaqDropdown
              question="Will I have to pay anything upfront?"
              answer="No. You pay nothing upfront. We handle the costs directly."
              backgroundColor="white"
              borderColor="#E5E7EB"
              questionColor="#475569"
              answerColor="#475569"
            />
            <FaqDropdown
              question="What happens if my car is undriveable?"
              answer="We&apos;ll get you a replacement vehicle right away, so you&apos;re not stuck without transport."
              backgroundColor="white"
              borderColor="#E5E7EB"
              questionColor="#475569"
              answerColor="#475569"
            />
            <FaqDropdown
              question="Will I lose my no-claims bonus?"
              answer="No. Your no-claims bonus stays protected when you claim with us."
              backgroundColor="white"
              borderColor="#E5E7EB"
              questionColor="#475569"
              answerColor="#475569"
            />
            <FaqDropdown
              question="What kind of repairs will be done on my car?"
              answer="Your car gets top-quality repairs with manufacturer-approved parts, ensuring safety and reliability."
              backgroundColor="white"
              borderColor="#E5E7EB"
              questionColor="#475569"
              answerColor="#475569"
            />
            <FaqDropdown
              question="Are there any mileage restrictions on the replacement car?"
              answer="No mileage limits! Use your hire vehicle freely."
              backgroundColor="white"
              borderColor="#E5E7EB"
              questionColor="#475569"
              answerColor="#475569"
            />
            <FaqDropdown
              question="How long can I keep the replacement car for?"
              answer="Keep the hire car as long as your claim is active. If your car is a write-off, the car remains with you for seven days after your settlement. For repairs, it&apos;s available until 24 hours after your car is fixed."
              backgroundColor="white"
              borderColor="#E5E7EB"
              questionColor="#475569"
              answerColor="#475569"
            />
          </div>
        </div>
      </section>
      <Footer phoneNumber="0333 344 2349" showClaimsLink={false}/>
    </div>
  );
};

export default Claim2Page;
