import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Settings, Wrench, Phone, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
  {
    icon: Settings,
    title: "Solar Installation",
    description: "Professional installation of solar panels and complete solar plant systems with certified technicians.",
    features: [
    "Site Assessment",
    "Custom Design",
    "Professional Installation",
    "Grid Connection"]

  },
  {
    icon: Wrench,
    title: "Maintenance & Repair",
    description: "Regular maintenance and repair services to ensure optimal performance of your solar systems.",
    features: [
    "Regular Cleaning",
    "Performance Monitoring",
    "Component Replacement",
    "System Optimization"]

  },
  {
    icon: Phone,
    title: "24/7 Support",
    description: "Round-the-clock customer support for all your solar and battery related queries and emergencies.",
    features: [
    "Emergency Response",
    "Technical Support",
    "Remote Monitoring",
    "Warranty Claims"]

  }];


  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive services to support your solar energy journey from installation to maintenance
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service) =>
          <Card key={service.title} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 text-center">
                  {service.description}
                </p>
                <div className="space-y-3">
                  {service.features.map((feature) =>
                <div key={feature} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                )}
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700 mt-6">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Ready to Go Solar?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Get a free consultation and custom quote for your solar energy needs. 
            Our experts will help you choose the perfect solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              Schedule Consultation
            </Button>
            <Button size="lg" variant="outline" className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border bg-background shadow-sm hover:text-accent-foreground h-10 rounded-md px-8 border-green-600 text-green-600 hover:bg-green-50">
              Call Now: +91 9161964000
            </Button>
          </div>
        </div>
      </div>
    </section>);

};

export default Services;