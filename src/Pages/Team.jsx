
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Users, Heart, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Team() {
  const teamMembers = [
    {
      name: "Saloni Shivangekar",
      email: "saloni.shivangekar25@vit.edu",
      role: "Student",
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Dhanvantari Gawade",
      email: "dhanvantari.1252040001@vit.edu",
      role: "Student",
      color: "from-green-500 to-green-600"
    },
    {
      name: "Abhaya Derle",
      email: "abhaya.1252040004@vit.edu",
      role: "Student",
      color: "from-purple-500 to-purple-600"
    },
    {
      name: "Vedant Sonawane",
      email: "vedant1252040019@vit.edu",
      role: "Student",
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Passionate students from VIT dedicated to making financial planning accessible and actionable for every Indian.
            </p>
          </div>

          {/* Mission Statement */}
          <Card className="mb-12 border-2 border-blue-200 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <Target className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
                  <p className="text-gray-700 leading-relaxed">
                    We're a team of students from Vishwakarma Institute of Technology (VIT) committed to democratizing financial planning in India. 
                    Our goal is to provide clear, actionable, and personalized financial guidance that empowers every individual to achieve financial freedom.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team Members Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {teamMembers.map((member, index) => (
              <Card 
                key={index} 
                className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <CardHeader className={`bg-gradient-to-r ${member.color} text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="text-xl">{member.name}</CardTitle>
                      <p className="text-white/90 text-sm">{member.role}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <a 
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors group"
                  >
                    <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="text-sm break-all">{member.email}</span>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Section */}
          <Card className="border-2 border-green-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Heart className="w-6 h-6 text-red-500" />
                Get In Touch
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 mb-6 leading-relaxed">
                Have questions, feedback, or suggestions? We'd love to hear from you! 
                Our team is constantly working to improve FIN-WISE India and make it more valuable for users like you.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                  onClick={() => window.location.href = `mailto:saloni.shivangekar25@vit.edu?subject=FIN-WISE Feedback&body=Hi Team,%0D%0A%0D%0A`}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Us
                </Button>
                <Button 
                  variant="outline"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                  onClick={() => window.open('https://vit.edu', '_blank')}
                >
                  Visit VIT Website
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Footer Note */}
          <div className="text-center mt-12 text-gray-600">
            <p className="text-sm">
              🎓 Project developed as part of academic initiative at Vishwakarma Institute of Technology
            </p>
            <p className="text-xs mt-2 text-gray-500">
              © 2025 FIN-WISE India Team. Made with ❤️ for financial empowerment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
