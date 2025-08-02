"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Fernando Calderon",
      role: "CEO, TechStart Inc.",
      service: "Video Editor",
      content: "Working with Oberstaff has been a game-changer for our content production. Our video editor delivered exceptional quality work that increased our social media engagement by 300%. The cost savings allowed us to invest more in marketing.",
      rating: 5,
      outcome: "300% increase in engagement",
      savings: "$25K annually"
    },
    {
      name: "Shadai Iborra",
      role: "Operations Director, ScaleUp Ltd",
      service: "Executive Assistant",
      content: "The executive assistants from Oberstaff have transformed our operations. They handle complex scheduling, project coordination, and research with incredible efficiency. It&apos;s like having a top-tier assistant at a fraction of the cost.",
      rating: 5,
      outcome: "90% reduction in admin time",
      savings: "$35K annually"
    },
    {
      name: "Kate McCaferty",
      role: "Real Estate Broker, Prime Properties",
      service: "Real Estate Support",
      content: "Our Oberstaff professional handles lead qualification, CRM management, and client follow-ups flawlessly. The time zone alignment means we can provide better customer service, and the quality of work is outstanding.",
      rating: 5,
      outcome: "40% more qualified leads",
      savings: "$20K annually"
    }
  ];

  const stats = [
    { value: "95%", label: "Client Satisfaction" },
    { value: "90%", label: "Faster Hiring" },
    { value: "70%", label: "Cost Reduction" },
    { value: "500+", label: "Happy Clients" }
  ];

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-heading">
            Success Stories
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            See how companies like yours are achieving remarkable results with Oberstaff
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-elegant border-0 relative overflow-hidden">
                <div className="absolute top-4 right-4 opacity-10">
                  <Quote className="w-8 h-8 text-primary" />
                </div>
                
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {testimonial.content}
                  </p>

                  {/* Outcomes */}
                  <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{testimonial.outcome}</div>
                      <div className="text-xs text-gray-500">Result</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">{testimonial.savings}</div>
                      <div className="text-xs text-gray-500">Saved</div>
                    </div>
                  </div>

                  {/* Author */}
                  <div className="border-t pt-4">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                    <div className="text-xs text-primary mt-1">{testimonial.service}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 font-heading">
              Proven Results
            </h3>
            <p className="text-gray-600 mt-2">
              Numbers that speak for themselves
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Video Testimonials CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-2xl shadow-card p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4 font-heading">
              See More Success Stories
            </h3>
            <p className="text-gray-600 mb-6">
              Watch video testimonials from our satisfied clients and learn how they transformed their businesses
            </p>
            <button className="inline-flex items-center px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 rounded-lg font-medium">
              Watch Video Testimonials
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
