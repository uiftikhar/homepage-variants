import { Button } from "./ui/button";
import { ArrowRight, CheckCircle2, Sparkles, Users, Zap } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

export function HeroVariant2() {
  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      {/* Navigation */}
      <nav className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-b border-gray-100">
        <div className="flex items-center justify-between pb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-indigo-600" />
            <span className="text-gray-900">Nebula</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Product</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Company</a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost">Sign In</Button>
            <Button>Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Content - Split Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-20">
          {/* Left Column - Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-200 text-indigo-700 mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">Introducing Nebula 2.0</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-gray-900 mb-6">
              Build amazing products faster than ever
            </h1>

            {/* Subheading */}
            <p className="text-gray-600 mb-8 max-w-lg">
              The all-in-one platform for modern teams. Collaborate seamlessly, ship faster, and scale with confidence.
            </p>

            {/* Feature List */}
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                </div>
                <span className="text-gray-700">Seamless team collaboration</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                </div>
                <span className="text-gray-700">Lightning-fast performance</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                </div>
                <span className="text-gray-700">Enterprise-grade security</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-4 mb-10">
              <Button size="lg" className="gap-2">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline">
                View Pricing
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-8 border-t border-gray-100">
              <div>
                <div className="text-gray-900 mb-1">10,000+</div>
                <div className="text-sm text-gray-500">Active teams</div>
              </div>
              <div>
                <div className="text-gray-900 mb-1">99.9%</div>
                <div className="text-sm text-gray-500">Uptime</div>
              </div>
              <div>
                <div className="text-gray-900 mb-1">4.9/5</div>
                <div className="text-sm text-gray-500">User rating</div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1700561570982-5f845601c505?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc2MTkwOTk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team collaboration"
                className="w-full h-auto"
              />
            </div>

            {/* Floating Feature Cards */}
            <div className="absolute -left-8 top-1/4 bg-white rounded-xl shadow-lg p-4 border border-gray-100 max-w-[200px]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-900 mb-1">Team Sync</div>
                  <div className="text-xs text-gray-500">Real-time updates</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 bottom-1/4 bg-white rounded-xl shadow-lg p-4 border border-gray-100 max-w-[200px]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-900 mb-1">Auto Deploy</div>
                  <div className="text-xs text-gray-500">Ship with confidence</div>
                </div>
              </div>
            </div>

            {/* Background Gradient */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-30"></div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Pattern */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </div>
  );
}
