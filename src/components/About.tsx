import React from "react";
import { Card, Flex } from "@radix-ui/themes";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Award, Users, Clock, Target } from "lucide-react";
import { motion } from "motion/react";

export function About() {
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
    <section id="about" className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Image */}
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1706841533834-6f0f090ba9f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwZGl2ZXJzZXxlbnwxfHx8fDE3NTc3NjgzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional team"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-8 -right-8 bg-gradient-to-r from-cyan-900 to-cyan-600 text-white p-6 rounded-lg shadow-xl">
                <p className="text-2xl font-bold">Trusted</p>
                <p className="text-sm">by professionals</p>
              </div>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                About <span className="text-green-900">GenzWave</span>
              </h2>
              <p className="text-md text-muted-foreground mb-6 leading-relaxed text-justify">
                We are a group of professionals, intending to payback to the society by contributing our knowledge and capabilities to bring about a positive change in the society. The social and business environment are facing significant challenges due to the lifestyle and attitude of the youth. Their reasoning and attitudes are creating major problems for themselves, their families, and society at large.  It has also been acknowledged that the youth have certain special capabilities, which needs to be understood and channelised productively. 
              </p>
              <p className="text-md text-muted-foreground mb-8 leading-relaxed text-justify">
                We are developing analytical based knowledge and superior skill set to help the youth to add value to the society, family, and be productive in their trade and profession. The knowledge will be imparted through lectures, training, counseling and consultancy by different professionals. </p>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="border-0 bg-secondary/30">
                  <Flex direction="column" gap="3">
                    <IconComponent className="w-8 h-8 text-primary mx-auto mb-3" />
                    <p className="text-2xl font-bold text-foreground mb-1">{stat.number}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </Flex>
                </Card>
              );
            })}
          </div>
          <div>
            <p className="text-md text-muted-foreground mb-8 leading-relaxed text-justify">
              There would be free and paid videos on different subjects and topics helping people to identify themselves to their problems and search for appropriate solutions. This would bring confidence among the members of the society to identify, analyse, and solve their problems effectively.
            </p>
            <p className="text-md text-muted-foreground mb-8 leading-relaxed text-justify">
              For deeper self-analysis, there is a Psychometric test and discussion with clinical Psychologist, who would help in identifying the area of concerns and provide solutions to overcome the problem. We intend to organize weekend camps to bring certain amount of discipline and to groom their personality to achieve the behavior and career goals.
            </p>
            <p className="text-md text-muted-foreground mb-8 leading-relaxed text-justify">
              Corporate training and lectures would be designed to align the behavior of staff to the organization needs and improve productivity. This service will be made known through the schools and colleges, NGO’s, Social media references, acquaintance and communicating with the corporate offices.
            </p>
          </div>
        </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <h2 className="md:text-2xl font-bold text-stale-700 mb-2">Purpose</h2>
            <ul className="text-sm list-disc mb-4 ml-4">
              <li className="pl-0" key="purpose-1">Create analytical base knowledge to develop personality</li>
              <li className="pl-0" key="purpose-2">Help people in identifying, analyzing and solving their problems</li>
            </ul>
          </div>
          <div>
            <h2 className="md:text-2xl font-bold text-stale-700 mb-2">Core Values</h2>
              <ul className="text-sm list-disc mb-4 ml-4">
                <li className="pl-0" key="core-value-1">Help people differentiate between right and wrong</li>
                <li className="pl-0" key="core-value-2">Encourage Behavior correction to bring social and personal changes.</li>
                <li className="pl-0" key="core-value-3">Help people to lead a respectable and meaningful life.</li>
              </ul>
          </div>
          <div>
            <h2 className="md:text-2xl font-bold text-stale-700 mb-2">Goals</h2>
            <ul className="text-sm list-disc mb-4 ml-4">
                <li className="pl-0" key="goal-1">To connect professionals who can contribute to the social cause.</li>
                <li className="pl-0" key="goal-2">Extend programs across different communities and locations.</li>
                <li className="pl-0" key="goal-3">Develop capabilities to address people's problems</li>
              </ul>
          </div>
        </div>
        </motion.div>
      </div>
    </section>
  );
}