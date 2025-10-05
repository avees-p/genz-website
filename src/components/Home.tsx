import React from "react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Award, Users, Clock, Target } from "lucide-react";
import { About } from "./About";
import { Services } from "./Services";
import { Contact } from "./Contact";
import { motion } from "motion/react"

export function Home() {
  const stats = [
    {
      icon: Users,
      number: "500+",
      label: "Clients Served"
    },
    {
      icon: Award,
      number: "15+",
      label: "Years Experience"
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Support Available"
    },
    {
      icon: Target,
      number: "98%",
      label: "Success Rate"
    }
  ];

  return (
    <>
      <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-center lg:text-left">
        <About />
      </motion.div>
      <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-center lg:text-left">
      <div className="bg-gray-100">
        <Services />
      </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-center lg:text-left">
        <Contact />
      </motion.div>
    </>
  );
}