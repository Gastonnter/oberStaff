"use client";

import { motion } from "framer-motion";
import { Award, Shield, Globe, Users } from "lucide-react";

export function CertificationsSection() {
  const certifications = [
    {
      icon: Award,
      title: "World's Top Workplaces",
      subtitle: "Remote Work 2024-2025",
      description: "Recognized as one of the world&apos;s top workplaces for remote work excellence",
      badge: "TOP WORKPLACE"
    },
    {
      icon: Shield,
      title: "ISO 27001 Certified",
      subtitle: "Information Security",
      description: "Internationally certified for information security management systems",
      badge: "ISO CERTIFIED"
    },
    {
      icon: Globe,
      title: "Jobgether Verified",
      subtitle: "Remote Work Platform",
      description: "Verified partner on leading remote work platforms for quality assurance",
      badge: "VERIFIED"
    },
    {
      icon: Users,
      title: "Dr. Job Pro Partner",
      subtitle: "Professional Network",
      description: "Strategic partner in professional talent networks across South America",
      badge: "PARTNER"
    }
  ];

  const complianceItems = [
    "GDPR Compliant",
    "SOC 2 Type II",
    "Employment Law Certified",
    "Tax Compliance Assured",
    "Background Check Verified",
    "Data Protection Certified"
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-heading">
            Certifications & Recognition
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Trust backed by industry certifications and recognition from leading organizations
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              className="bg-white rounded-lg shadow-card p-6 text-center border border-gray-100 hover:shadow-elegant transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="relative mb-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <cert.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 bg-primary text-white text-xs px-2 py-1 rounded-full font-bold">
                  {cert.badge}
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2 font-heading">
                {cert.title}
              </h3>
              
              <p className="text-sm text-primary font-medium mb-3">
                {cert.subtitle}
              </p>
              
              <p className="text-sm text-gray-600">
                {cert.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Compliance Section */}
        <motion.div 
          className="bg-white rounded-2xl shadow-elegant p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 font-heading mb-4">
              Full Compliance Assurance
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We handle all legal and compliance requirements so you can focus on your business. 
              Our comprehensive compliance framework ensures you&apos;re protected in every jurisdiction.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {complianceItems.map((item, index) => (
              <motion.div
                key={item}
                className="flex items-center p-3 bg-gray-50 rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                <span className="text-sm font-medium text-gray-700">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security & Trust Section */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 font-heading">
              Enterprise-Grade Security
            </h3>
            <p className="text-blue-100 mb-8 max-w-3xl mx-auto">
              Your data and business information are protected by military-grade security protocols. 
              We maintain the highest standards of data protection and privacy.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-white/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <h4 className="font-semibold mb-2">256-bit Encryption</h4>
                <p className="text-sm text-blue-100">Bank-level security for all data</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-white/10 rounded-lg flex items-center justify-center">
                  <Globe className="w-6 h-6" />
                </div>
                <h4 className="font-semibold mb-2">Global Compliance</h4>
                <p className="text-sm text-blue-100">Meets international standards</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-white/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <h4 className="font-semibold mb-2">Vetted Professionals</h4>
                <p className="text-sm text-blue-100">Thoroughly screened talent</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
