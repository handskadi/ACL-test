"use client";
import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import PhoneButton from "@/components/PhoneButton";
import StepBox from "@/components/StepBox";
import CarIcon from "@/public/car-icon.svg";
import ShieldIcon from "@/public/shield-icon.svg";
import MoneyBillIcon from "@/public/money-bill-icon.svg";
import FaqDropdown from "@/components/FaqDropdown";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="px-4 pt-4 md:py-12">
        <div className="max-w-6xl mx-auto pb-8 border-b border-[#E5E5E5]">
          <div className="md:flex md:items-center md:gap-12">
            {/* Text Content */}
            <div className="md:w-1/2">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Accident? We Make Claims Easy and Stress-Free.
              </h1>
              <p className="text-base text-gray-700 mb-6">
                At Accident Claims Line, we handle everything from guiding you
                through the claims process, to arranging hire vehicles and
                vehicle repair on your behalf. As an accident management
                company, we have your best interest at heart, as we are not
                affiliated with any insurance companies.
              </p>
              {/* Phone Button - Desktop */}
              <div className="hidden md:block">
                <PhoneButton
                  phoneNumber="03303412329"
                  textColor="#FFFFFF"
                  iconColor="#FFFFFF"
                >
                  Call Us: 0330 341 2329
                </PhoneButton>
              </div>
            </div>

            {/* Image */}
            <div className="md:w-2/3 mb-6 md:mb-12">
              <Image
                src="/hero-home-image.png"
                alt="Accident Claims Support"
                className="w-full h-auto rounded-lg shadow-lg"
                width={1200}
                height={600}
                layout="responsive"
              />
            </div>
          </div>

          {/* Phone Button - Mobile */}
          <div className="flex md:hidden mt-2">
            <PhoneButton
              className="w-full"
              phoneNumber="03333442438"
              textColor="#FFFFFF"
              iconColor="#FFFFFF"
            >
              Start a Claim Now
            </PhoneButton>
          </div>
        </div>
      </section>

      {/* Support Process Section */}
      <section className="px-4 py-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-2">
            Our Step-by-Step Support Process
          </h2>
          <p className="max-w-xl text-base text-gray-700">
            We simplify the process after your accident. From providing a
            replacement vehicle to managing repairs and handling your claim, we
            take care of everything so you don&apos;t have to.
          </p>
        </div>
        <div className="max-w-6xl grid md:grid-cols-2 gap-3 py-4 mx-auto">
          <StepBox
            number={1}
            title="Call us on 0330 341 2329"
            description="Our team is available to guide you through every detail as soon as you reach out. A quick call is all it takes to set everything in motion."
          />
          <StepBox
            number={2}
            title="Like-for-Like Replacement"
            description="We&apos;ll deliver a vehicle that matches yours, ensuring your day-to-day life isn&apos;t interrupted. You won&apos;t be left stranded or out of pocket."
          />
          <StepBox
            number={3}
            title="Insurer Notification"
            description="We handle all communication with insurers and ensure the at-fault party&apos;s insurer covers the costs—saving you time and hassle."
          />
          <StepBox
            number={4}
            title="Repairs to your vehicle"
            description="We work with manufacturer-approved repairers to restore your car to its pre-accident condition using genuine parts and expert care."
          />
          <StepBox
            number={5}
            title="If your vehicle is written off"
            description="If your car is beyond repair, we&apos;ll assist in securing a fair settlement and provide a replacement vehicle to keep you moving while everything is finalized."
          />
          <StepBox
            number={6}
            title="Claim Conclusion"
            description="We deliver your vehicle back fully repaired within 24 hours of repairs being completed, or in the event your vehicle was written off, we arrange collection 7 days after receipt of your pre accident value settlement."
          />
        </div>
      </section>

      {/* Advantages Section */}
      <section className="px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">
            The Accident Claims Line Advantages
          </h2>
          <p className="max-w-xl text-base text-gray-700 mb-12">
            At Accident Claims Line, we handle everything after your
            accident—providing a replacement car, protecting your no-claims
            bonus, and ensuring you pay no excess fees—so you can move forward
            stress-free.
          </p>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Like-for-Like Replacement Vehicle */}
            <div className="flex flex-row md:flex-col gap-4">
              <div className="flex-shrink-0">
                <Image
                  src={CarIcon.src}
                  alt="Car icon"
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">
                  Like-for-Like Replacement Vehicle
                </h3>
                <p className="text-base text-gray-700">
                  We provide a replacement car that matches your own, ensuring
                  minimal disruption to your daily life.
                </p>
              </div>
            </div>

            {/* Protect Your No-Claims Bonus */}
            <div className="flex flex-row md:flex-col gap-4">
              <div className="flex-shrink-0">
                <Image
                  src={ShieldIcon.src}
                  alt="Shield icon"
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">
                  Protect Your No-Claims Bonus
                </h3>
                <p className="text-base text-gray-700">
                  Your no-claims bonus stays safe. We handle the claim directly
                  with the at-fault party&apos;s insurer, so it won&apos;t
                  affect your policy.
                </p>
              </div>
            </div>

            {/* No Excess Fees to Pay */}
            <div className="flex flex-row md:flex-col gap-4">
              <div className="flex-shrink-0">
                <Image
                  src={MoneyBillIcon.src}
                  alt="Money bill icon"
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">
                  No Excess Fees to Pay
                </h3>
                <p className="text-base text-gray-700">
                  You won&apos;t pay a single penny in excess. We manage the
                  costs directly, so you don&apos;t have to worry about
                  unexpected charges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="max-w-xl text-base text-gray-700 mb-6">
            Find answers to common questions about our services and how we can
            help you after an accident.
          </p>
        </div>

        <div className="max-w-6xl mx-auto md:flex md:gap-4">
          {/* Left Column */}
          <div className="md:w-1/2 space-y-2">
            <FaqDropdown
              question="What is Accident Management?"
              answer="Accident management handles everything after an accident that wasn&apos;t your fault, including claims, repairs, and providing a replacement vehicle, so you don&apos;t have to worry about the details."
            />
            <FaqDropdown
              question="Will I have to pay anything upfront?"
              answer="No, you won&apos;t pay a penny upfront. We cover the costs and recover them directly from the at-fault party&apos;s insurer."
            />
            <FaqDropdown
              question="How quickly can I get a replacement car?"
              answer="We provide like-for-like replacement vehicles, often on the same day of your accident, so you&apos;re not left without transport."
            />
          </div>
          {/* Right Column */}
          <div className="md:w-1/2 space-y-2 mt-2 md:mt-0">
            <FaqDropdown
              question="What if my car is undriveable?"
              answer="If your car is undriveable, we&apos;ll arrange for it to be recovered and provide a replacement vehicle right away."
            />
            <FaqDropdown
              question="Will I lose my no-claims bonus?"
              answer="No, your no-claims bonus remains intact. We ensure the claim is handled directly with the at-fault party&apos;s insurer."
            />
            <FaqDropdown
              question="What if my car is written off?"
              answer="If your car is a total loss, we&apos;ll assist in securing a fair settlement and provide a replacement vehicle while your claim is resolved."
            />
          </div>
        </div>
      </section>

      {/* Numbers Section */}
      {/*
      <section className="px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-2">Our Impact in Numbers</h2>
          <p className="max-w-xl text-base text-gray-700 mb-8">
            See how we&apos;ve made a difference—thousands of claims resolved,
            satisfied drivers supported, and accidents turned into stress-free
            recoveries.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">  
            <div>
              <p className="text-3xl md:text-4xl font-bold mb-2">10,000+</p>
              <p className="text-base text-gray-700">Claims Resolved</p>
            </div>     
            <div>
              <p className="text-3xl md:text-4xl font-bold mb-2">£8M</p>
              <p className="text-base text-gray-700">Saved for Our Customers</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold mb-2">100%</p>
              <p className="text-base text-gray-700">Customer Satisfaction</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold mb-2">24/7</p>
              <p className="text-base text-gray-700">Support Available</p>
            </div>
          </div>
        </div>
      </section>
      */}
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Homepage;
