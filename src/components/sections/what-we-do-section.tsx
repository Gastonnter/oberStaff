"use client";

import { motion } from "framer-motion";
import { Globe, Users, Shield, TrendingUp } from "lucide-react";

export function WhatWeDoSection() {
  const features = [
    {
      icon: Globe,
      title: "Global Bridge",
      description: "We connect US/EU companies with top-tier South American talent, creating perfect partnerships across continents."
    },
    {
      icon: Users,
      title: "Dual Value Creation",
      description: "Companies save up to 70% on costs while professionals gain access to international opportunities and better quality of life."
    },
    {
      icon: Shield,
      title: "Legal Protection",
      description: "Full compliance and legal protection for both employers and employees, handling all employment complexities."
    },
    {
      icon: TrendingUp,
      title: "Scalable Growth",
      description: "Flexible staffing solutions that grow with your business, from single hires to entire team expansions."
    }
  ];

  return (
    <section id="what-we-do" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-heading">
            What We Do
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Oberstaff is your strategic outsourcing partner, bridging the gap between exceptional talent and growing companies.
          </p>
        </motion.div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-primary/10 text-primary mx-auto">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900 font-heading">
                  {feature.title}
                </h3>
                <p className="mt-2 text-base text-gray-500">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Visual diagram */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 font-heading">
              How Oberstaff Bridges the Gap
            </h3>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 md:space-x-8">
            {/* US/EU Companies */}
            <div className="flex-1 text-center">
              <div className="w-24 h-24 mx-auto bg-blue-500 rounded-full flex items-center justify-center mb-4">
                <Globe className="w-12 h-12 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900">US/EU Companies</h4>
              <p className="text-sm text-gray-600 mt-2">
                Need quality talent<br />
                Want to reduce costs<br />
                Require flexibility
              </p>
            </div>

            {/* Oberstaff Bridge */}
            <div className="flex-1 text-center">
              <div className="w-24 h-24 mx-auto bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                <div className="text-white font-bold text-lg">OS</div>
              </div>
              <h4 className="text-lg font-semibold text-primary">Oberstaff</h4>
              <p className="text-sm text-gray-600 mt-2">
                Recruits & vets talent<br />
                Handles legal compliance<br />
                Provides ongoing support
              </p>
            </div>

            {/* South American Talent */}
            <div className="flex-1 text-center">
              <div className="w-24 h-24 mx-auto bg-green-500 rounded-full flex items-center justify-center mb-4">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900">SA Professionals</h4>
              <p className="text-sm text-gray-600 mt-2">
                Highly skilled talent<br />
                Aligned time zones<br />
                International opportunities
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
