"use client";

import { motion } from "framer-motion";
import { MessageSquare, Search, Users } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      step: 1,
      icon: MessageSquare,
      title: "Share Your Needs",
      description: "Tell us about your project requirements, skills needed, and team preferences. We'll understand your exact needs in a 15-minute consultation.",
      features: ["Detailed requirements analysis", "Cultural fit assessment", "Timeline planning"]
    },
    {
      step: 2,
      icon: Search,
      title: "We Recruit & Vet",
      description: "Our expert team sources, interviews, and thoroughly vets candidates using psychometric testing and technical assessments.",
      features: ["Technical skill validation", "Psychometric testing", "Background verification"]
    },
    {
      step: 3,
      icon: Users,
      title: "Start Working",
      description: "Get matched with pre-vetted professionals who are legally hired by Oberstaff. Replace anytime with our flexible guarantee.",
      features: ["Instant team integration", "Ongoing support", "Performance monitoring"]
    }
  ];

  return (
    <section id="how-it-works" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-heading">
            How It Works
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Get started with top remote talent in just 3 simple steps
          </p>
        </motion.div>

        <div className="mt-16">
          <div className="relative">
            {/* Timeline line for desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              {steps.map((step, index) => (
                <motion.div
                  key={step.step}
                  className="relative text-center lg:text-left"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  {/* Step number circle */}
                  <div className="flex items-center justify-center lg:justify-start mb-6">
                    <div className="relative">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-elegant relative z-10">
                        <step.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-white border-2 border-primary rounded-full flex items-center justify-center text-xs font-bold text-primary">
                        {step.step}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-4 font-heading">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {step.description}
                  </p>

                  <ul className="space-y-2">
                    {step.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center justify-center lg:justify-start text-sm text-gray-500">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline stats */}
        <motion.div 
          className="mt-16 bg-white rounded-2xl p-8 shadow-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 font-heading">
              Average Timeline
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24 hours</div>
              <p className="text-gray-600">First candidate profiles</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">3-5 days</div>
              <p className="text-gray-600">Complete vetting process</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">1 week</div>
              <p className="text-gray-600">Team member starts</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
