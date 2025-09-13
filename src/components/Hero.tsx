import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Leaf, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Power Your Future with 
                <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"> Solar Energy</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Premium inverter batteries and complete solar plant solutions. 
                Trusted by thousands of customers for reliable, sustainable energy.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-6">
              <div className="text-center">
                <div className="ml-3 text-xl font-bold text-gray-800">5000+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">25+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600"></div>
                <div className="text-sm text-gray-600"></div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                Shop Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                Free Consultation
              </Button>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center text-gray-600">
                <Zap className="w-5 h-5 text-yellow-500 mr-2" />
                <span>High Performance</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Leaf className="w-5 h-5 text-green-500 mr-2" />
                <span>Eco-Friendly</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Award className="w-5 h-5 text-blue-500 mr-2" />
                <span>Certified Quality</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl p-8 transform rotate-3 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&h=400&fit=crop&crop=entropy"
                alt="Solar panels on house roof"
                className="w-full h-80 object-cover rounded-2xl shadow-lg transform -rotate-3" />

            </div>
            {/* Floating elements */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-4 border">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Energy Efficient</div>
                  <div className="text-sm text-gray-600">Save up to 80%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default Hero;