import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Users, LineChart, Shield, Zap, TrendingUp, Award, Brain, Target, Lightbulb, BarChart3, DollarSign, Globe } from "lucide-react";

const Index: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>PORTALYZE — Transform Your Fintech Ideas Into Winning Strategies</title>
        <meta
          name="description"
          content="Professional fintech strategy platform connecting entrepreneurs with Idea Owners or Startup Foundes. Transform your fintech ideas using advanced market analysis and proven frameworks."
        />
        <link rel="canonical" href="/" />
        <meta property="og:title" content="PORTALYZE — Transform Your Fintech Ideas Into Winning Strategies" />
        <meta property="og:description" content="advanced analytics, and proven frameworks for fintech success." />
      </Helmet>

      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
              

              
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              PORTALYZE
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-purple-600">Sign in</Button>
            </Link>
            <Link to="/register">
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      <main className="relative">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
        </div>

        {/* HERO SECTION */}
        <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in">
                <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700 mb-8 shadow-sm">
                  <Award className="h-4 w-4" />
                  Professional Fintech Strategy Platform
                </div>
                
                <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance mb-6 text-gray-900">
                  Transform your <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">fintech idea</span> into a winning strategy
                </h1>
                
                <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
                  Where fintech vision meets strategic clarity — get expert-backed insights to build your idea or back the next game-changing startup.</p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/register">
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300">
                      Start Your Transformation
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:border-purple-300 hover:text-purple-600">
                      Sign In
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="relative animate-slide-up">
                <Card className="shadow-2xl bg-white border-gray-200">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
                        <Brain className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">PORTALYZE Professional</h3>
                        <p className="text-gray-600 text-sm">Strategic fintech transformation</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-6">
                      <div className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100">
                        <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-gray-600">investors</div>
                        <div className="text-2xl font-bold text-purple-600">90+</div>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100">
                        <BarChart3 className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-gray-600">Success Rate</div>
                        <div className="text-2xl font-bold text-emerald-600">94%</div>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100">
                        <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-gray-600"> proven strategies</div>
                        <div className="text-2xl font-bold text-blue-600">100+</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">Why choose PORTALYZE?</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Professional frameworks and guidance to transform your fintech ideas into market-ready strategies
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="group hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-white border-gray-200">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl transition-all duration-300">
                    <Brain className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Strategic Frameworks</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Apply proven business frameworks like Porter's 5 Forces and market positioning to validate and refine your fintech concept.
                  </p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-white border-gray-200">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl transition-all duration-300">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Expert Strategists</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Connect with certified fintech strategists and industry veterans who have successfully launched and scaled fintech companies.
                  </p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-white border-gray-200">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl transition-all duration-300">
                    <Lightbulb className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Investor-Ready Pitches</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Transform your strategy into compelling investor presentations with market analysis, competitive positioning, and growth projections.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">How PORTALYZE works</h2>
              <p className="text-xl text-gray-600">Simple steps to transform your fintech idea</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Share Your Idea</h3>
                <p className="text-gray-600 leading-relaxed">
                  Upload your fintech concept and receive a comprehensive AI-generated Porter’s Five Forces report and tailored business strategy.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Strategic Analysis</h3>
                <p className="text-gray-600 leading-relaxed">
                  Use AI-driven tools and expert guidance to prepare a compelling pitch that highlights your idea’s strengths and market potential.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Launch Ready</h3>
                <p className="text-gray-600 leading-relaxed">
                  Pitch your refined idea directly to a community of investors actively looking to fund promising fintech startups.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">Trusted by fintech innovators worldwide</h2>
              <p className="text-xl text-gray-600">Join successful entrepreneurs who transformed their ideas with PORTALYZE</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">2.5K+</div>
                  <div className="text-gray-600 font-medium">Ideas Transformed</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-emerald-600 mb-2">90+</div>
                  <div className="text-gray-600 font-medium">investors</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">€450M+</div>
                  <div className="text-gray-600 font-medium">Funding Raised</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-amber-600 mb-2">94%</div>
                  <div className="text-gray-600 font-medium">Success Rate</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 bg-gradient-to-r from-purple-600 to-blue-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to transform your fintech idea?
            </h2>
            <p className="text-xl text-purple-100 mb-10 leading-relaxed">
              Join thousands of entrepreneurs who have successfully launched their fintech companies with expert strategic guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300">
                  Get Started Today
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row gap-8 md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                PORTALYZE
              </span>
            </div>
            
            <div className="text-sm text-gray-500">
              © 2025 PORTALYZE. All rights reserved.
            </div>
            
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-purple-600 transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-purple-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-purple-600 transition-colors">Contact Support</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Index;