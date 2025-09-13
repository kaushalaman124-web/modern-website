import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Users, Award, Zap, Leaf } from 'lucide-react';

const About = () => {
  const achievements = [
  { number: "5000+", label: "Satisfied Customers", icon: Users },
  { number: "25+", label: "Years Experience", icon: Award },
  { number: "2000+", label: "Systems Installed", icon: Zap },
  { number: "50MW+", label: "Clean Energy Generated", icon: Leaf }];


  const whyChooseUs = [
  "Premium quality products from trusted brands",
  "Professional installation and maintenance",
  "Competitive pricing with flexible payment options",
  "Comprehensive warranty and after-sales support",
  "Certified and experienced technicians",
  "24/7 customer support and monitoring"];


  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Kaushal Electronics
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leading provider of solar energy solutions & home ups, dedicated to bringing sustainable and reliable power to homes and businesses across the region.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">
              Powering Tomorrow, Today
            </h3>
            <p className="text-gray-600 leading-relaxed">
              With over 5 years of experience in the renewable energy sector, SolarPower Shop 
              has established itself as a trusted name in solar solutions. We specialize in 
              high-quality inverter batteries and complete solar plant installations.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to make clean, sustainable energy accessible to everyone while 
              providing exceptional service and support throughout your solar journey.
            </p>

            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Why Choose Us?</h4>
              {whyChooseUs.map((point) =>
              <div key={point} className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{point}</span>
                </div>
              )}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&h=400&fit=crop&crop=entropy"
              alt="Solar technician working on installation"
              className="w-full h-96 object-cover rounded-2xl shadow-lg" />

            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-lg p-6 border">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">100%</div>
                <div className="text-sm text-gray-600">Customer Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement) =>
          <Card key={achievement.label} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  {achievement.number}
                </div>
                <div className="text-sm text-gray-600">
                  {achievement.label}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>);

};

export default About;