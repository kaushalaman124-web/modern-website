import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Battery, Sun, Zap, Shield, Car } from 'lucide-react';

const Products = () => {
  const products = [
  {
    category: "Inverter Batteries",
    icon: Battery,
    items: [
    {
      name: "Lithium Battery",
      description: "Long-lasting tubular battery with 5-year warranty",
      features: ["Maintenance Free", "5 Year Warranty", "Deep Cycle", "Maintenance Free"],
      price: "From ₹24,000",
      image: "https://images.unsplash.com/photo-1615822409196-ea189879c4a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MTg3MTl8MHwxfHNlYXJjaHwxfHxBJTIwY3JvcHBlZCUyMGltYWdlJTIwZnJvbSUyMFVuc3BsYXNoJTIwd2l0aCUyMGElMjB3aWR0aCUyMG9mJTIwMzAwJTIwcGl4ZWxzJTIwYW5kJTIwYSUyMGhlaWdodCUyMG9mJTIwMjAwJTIwcGl4ZWxzJTJDJTIwc2hvd2Nhc2luZyUyMGElMjBzcGVjaWZpYyUyMHN1YmplY3QufGVufDB8fHx8MTc1NDk5NjA0NXww&ixlib=rb-4.1.0&q=80&w=200$w=300"
    },
    {
      name: "Lead Acid Tublar Battery",
      description: "Premium gel battery for maximum performance",
      features: ["150AH - 250AH Capacity", "Upto 5 Year Warranty", "deep cycle", "Low Maintenance"],
      price: "From ₹11,000",
      image: "https://images.unsplash.com/photo-1615822409196-ea189879c4a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MTg3RTl8MHwxfHNlYXJjaHwxfHxBJTIwY3JvcHBlZCUyMGltYWdlJTIwZnJvbSUyMFVuc3BsYXNoJTIwd2l0aCUyMGElMjB3aWR0aCUyMG9mJTIwMzAwJTIwcGl4ZWxzJTIwYW5kJTIwYSUyMGhlaWdodCUyMG9mJTIwMjAwJTIwcGl4ZWxzJTJDJTIwc2hvd2Nhc2luZyUyMGElMjBzcGVjaWZpYyUyMHN1YmplY3QufGVufDB8fHx8MTc1NDk5NjA0NXww&ixlib=rb-4.1.0&q=80&w=200$w=300"
    }]

  },
  {
    category: "Automotive Batteries",
    icon: Car,
    items: [
    {
      name: "Car Battery ",
      description: "High-performance automotive battery for cars and SUVs",
      features: ["4 Year Warranty", "Variety", "Maintenance Free", "Quick Start"],
      price: "From ₹3,200",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&crop=entropy"
    },
    {
      name: "Heavy Duty Truck Battery",
      description: "Reliable battery solution for commercial vehicles",
      features: ["High Capacity", "4 Year Warranty", "Deep Cycle", "Vibration Resistant"],
      price: "From ₹7,000",
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=300&h=200&fit=crop&crop=entropy"
    }]

  },
  {
    category: "Solar Plants",
    icon: Sun,
    items: [
    {
      name: "Residential 3KW System",
      description: "Complete solar solution for homes",
      features: ["3KW Capacity", "25 Year Warranty", "Grid-Tied", "Professional Installation"],
      price: "From ₹1,80,000",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=300&h=200&fit=crop&crop=entropy"
    },
    {
      name: "Commercial 10KW System",
      description: "High-capacity system for businesses",
      features: ["10KW Capacity", "25 Year Warranty", "Remote Monitoring", "Maintenance Included"],
      price: "From ₹5,50,000",
      image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=300&h=200&fit=crop&crop=entropy"
    }]

  }];


  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            High-quality inverter batteries and solar plant solutions for all your energy needs
          </p>
        </div>

        <div className="space-y-16">
          {products.map((category) =>
          <div key={category.category}>
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center mr-4">
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{category.category}</h3>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {category.items.map((product) =>
              <Card key={product.name} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                    <div className="aspect-video overflow-hidden rounded-t-lg">
                      <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

                    </div>
                    <CardHeader>
                      <div className="text-sm text-gray-600">
                        <CardTitle className="font-semibold tracking-tight text-xl text-gray-900">{product.name}</CardTitle>
                        <Badge variant="secondary" className="inline-flex items-center rounded-md border px-2.5 py-0.5 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary hover:bg-secondary/80 font-semibold tracking-tight text-xl text-gray-900">
                          {product.price}
                        </Badge>
                      </div>
                      <CardDescription className="text-sm text-gray-600">
                        {product.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-2">
                        {product.features.map((feature) =>
                    <div key={feature} className="flex items-center text-sm text-gray-600">
                            <Shield className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                    )}
                      </div>
                      <div className="flex gap-3 pt-4">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700">
                          Get Quote
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
              )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default Products;