"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  DollarSign, 
  Shield, 
  TrendingUp, 
  Clock, 
  Users, 
  CheckCircle,
  Globe,
  HeadphonesIcon
} from "lucide-react";

export function BenefitsSection() {
  const benefits = [
    {
      icon: DollarSign,
      title: "70% Cost Savings",
      description: "Reduce payroll costs significantly while maintaining high-quality output",
      details: ["Lower salary expectations", "No benefits overhead", "Reduced office costs"]
    },
    {
      icon: Shield,
      title: "Zero Employer Liability",
      description: "Full legal protection with compliant employment practices",
      details: ["Legal compliance handled", "Employment law protection", "Risk mitigation"]
    },
    {
      icon: TrendingUp,
      title: "Infinite Scalability",
      description: "Scale your team up or down based on project needs",
      details: ["Flexible team size", "Quick scaling", "No hiring commitments"]
    },
    {
      icon: CheckCircle,
      title: "Pre-Vetted Talent",
      description: "Rigorously tested professionals with proven track records",
      details: ["Technical assessments", "Psychometric testing", "Reference verification"]
    },
    {
      icon: Clock,
      title: "Aligned Time Zones",
      description: "Work with professionals in compatible time zones for real-time collaboration",
      details: ["Overlap working hours", "Real-time communication", "Synchronized schedules"]
    },
    {
      icon: Users,
      title: "Cultural Compatibility",
      description: "South American professionals with strong cultural alignment",
      details: ["Similar work ethics", "Communication style", "Professional values"]
    },
    {
      icon: Globe,
      title: "Flexible Contracts",
      description: "Adaptable engagement models to fit your specific needs",
      details: ["Part-time/full-time", "Project-based", "Long-term partnerships"]
    },
    {
      icon: HeadphonesIcon,
      title: "Ongoing Support",
      description: "Dedicated account management and continuous support",
      details: ["24/7 support", "Performance monitoring", "Issue resolution"]
    }
  ];

  return (
    <section id="benefits" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-heading">
            Why Choose Oberstaff
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Experience the competitive advantages that make Oberstaff the preferred choice for remote staffing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-elegant transition-shadow duration-300 border-0 shadow-card">
                <CardHeader className="text-center pb-4">
                  <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg font-heading">
                    {benefit.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 text-sm mb-4 text-center">
                    {benefit.description}
                  </p>
                  <ul className="space-y-2">
                    {benefit.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center text-xs text-gray-500">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8 font-heading">
              Oberstaff vs Traditional Hiring
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Feature</th>
                    <th className="text-center py-3 px-4 font-semibold text-primary">Oberstaff</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-600">Traditional Hiring</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="py-3 px-4 text-gray-900">Time to Hire</td>
                    <td className="py-3 px-4 text-center text-primary font-semibold">1 week</td>
                    <td className="py-3 px-4 text-center text-gray-600">6-12 weeks</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-900">Cost Savings</td>
                    <td className="py-3 px-4 text-center text-primary font-semibold">Up to 70%</td>
                    <td className="py-3 px-4 text-center text-gray-600">0%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-900">Legal Liability</td>
                    <td className="py-3 px-4 text-center text-primary font-semibold">Zero</td>
                    <td className="py-3 px-4 text-center text-gray-600">Full</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-900">Scalability</td>
                    <td className="py-3 px-4 text-center text-primary font-semibold">Instant</td>
                    <td className="py-3 px-4 text-center text-gray-600">Limited</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-900">Support</td>
                    <td className="py-3 px-4 text-center text-primary font-semibold">24/7</td>
                    <td className="py-3 px-4 text-center text-gray-600">Limited</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
