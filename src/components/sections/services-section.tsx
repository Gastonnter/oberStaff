"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Palette, 
  MessageSquare, 
  Users, 
  TrendingUp, 
  BarChart3, 
  PenTool,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export function ServicesSection() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const services = [
    {
      icon: MessageSquare,
      title: "Social Media Management",
      description: "Comprehensive social media strategy and execution",
      details: [
        "Content creation and curation",
        "Community management",
        "Social media advertising",
        "Analytics and reporting",
        "Brand voice development"
      ],
      skills: ["Facebook", "Instagram", "Twitter", "LinkedIn", "TikTok"]
    },
    {
      icon: Palette,
      title: "Graphic Design & Video",
      description: "Creative visual content for all your marketing needs",
      details: [
        "2D/3D graphic design",
        "Video editing and production",
        "Brand identity design",
        "Marketing collateral",
        "Motion graphics"
      ],
      skills: ["Adobe Creative Suite", "After Effects", "Blender", "Figma"]
    },
    {
      icon: Users,
      title: "Executive Assistance",
      description: "High-level administrative support for executives",
      details: [
        "Calendar management",
        "Email management",
        "Travel coordination",
        "Project coordination",
        "Research and analysis"
      ],
      skills: ["Project Management", "CRM Systems", "Scheduling Tools"]
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Data-driven marketing strategies that deliver results",
      details: [
        "SEO optimization",
        "SEM and PPC campaigns",
        "Analytics and reporting",
        "Content marketing",
        "Email marketing"
      ],
      skills: ["Google Ads", "Google Analytics", "SEMrush", "HubSpot"]
    },
    {
      icon: BarChart3,
      title: "Commercial Strategy",
      description: "Strategic business development and automation",
      details: [
        "CRM implementation",
        "Sales process automation",
        "Lead generation strategies",
        "Business analysis",
        "Process optimization"
      ],
      skills: ["Salesforce", "HubSpot", "Zapier", "Process Mapping"]
    },
    {
      icon: PenTool,
      title: "Content Writing",
      description: "Compelling copy that converts and engages",
      details: [
        "Website copywriting",
        "Blog content creation",
        "Email marketing copy",
        "Social media content",
        "Technical documentation"
      ],
      skills: ["SEO Writing", "Content Strategy", "Research", "Editing"]
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-heading">
            Services Offered
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Access top talent across multiple disciplines to scale your business operations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-elegant transition-all duration-300 cursor-pointer border-0 shadow-card">
                <CardHeader 
                  onClick={() => setExpandedService(expandedService === index ? null : index)}
                  className="pb-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <service.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg font-heading text-left">
                          {service.title}
                        </CardTitle>
                      </div>
                    </div>
                    {expandedService === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <CardDescription className="text-left">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                
                {expandedService === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CardContent className="pt-0">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Key Services:</h4>
                          <ul className="space-y-1">
                            {service.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-center text-sm text-gray-600">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0"></div>
                                {detail}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Key Skills:</h4>
                          <div className="flex flex-wrap gap-2">
                            {service.skills.map((skill, skillIndex) => (
                              <span 
                                key={skillIndex}
                                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-2xl shadow-elegant p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 font-heading">
              Don&apos;t See Your Service?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We work with professionals across many disciplines. If you need a specific skill set, 
              let us know and we&apos;ll find the right talent for your project.
            </p>
            <a 
              href="#contact"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90 transition-colors"
            >
              Discuss Your Needs
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
