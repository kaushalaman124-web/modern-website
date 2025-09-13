import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 9682745075", "+91 9415056568"],
    color: "text-green-600"
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@kaushalelectronics.com", ""],
    color: "text-blue-600"
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["236, Dariyapur Road, Sultanpur", "Exide Care, Durgapuri Colony, Ayodhya"],
    color: "text-purple-600"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon-Sat: 10:00 AM - 8:00 PM", ""],
    color: "text-orange-600"
  }];


  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to start your solar journey? Get in touch with our experts for a free consultation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Get in Touch
              </h3>
              <p className="text-gray-600 mb-8">
                Have questions about our products or services? Our team is here to help 
                you find the perfect solar solution for your needs.
              </p>
            </div>

            <div className="grid gap-6">
              {contactInfo.map((info) =>
              <Card key={info.title} className="border-l-4 border-l-green-500 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center`}>
                        <info.icon className={`w-6 h-6 ${info.color}`} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">{info.title}</h4>
                        {info.details.map((detail, index) =>
                      <p key={index} className="text-gray-600">{detail}</p>
                      )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    First Name
                  </label>
                  <Input placeholder="John" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Last Name
                  </label>
                  <Input placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Email
                </label>
                <Input type="email" placeholder="john.doe@example.com" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Phone
                </label>
                <Input type="tel" placeholder="+91 9682745075" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Service Interest
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option value="">Select a service</option>
                  <option value="solar-installation">Solar Installation</option>
                  <option value="inverter-battery">Inverter Battery</option>
                  <option value="maintenance">Maintenance & Repair</option>
                  <option value="consultation">Free Consultation</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Message
                </label>
                <Textarea
                  placeholder="Tell us about your energy needs and how we can help..."
                  rows={4} />

              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3">
                Send Message
              </Button>

              <div className="text-center text-sm text-gray-600">
                We'll get back to you within 24 hours
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>);

};

export default Contact;