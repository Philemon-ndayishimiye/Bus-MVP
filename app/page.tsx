'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { Clock, Users, CheckCircle, MapPin, Star, MessageSquare, TrendingDown, Bus, Smartphone } from 'lucide-react'

// Mock data
const mockBuses = [
  { id: '21A', time: '8:10 AM', crowdLevel: 'low', waitReduction: '15 min saved' },
  { id: '45B', time: '8:15 AM', crowdLevel: 'medium', waitReduction: '12 min saved' },
  { id: '33C', time: '8:22 AM', crowdLevel: 'low', waitReduction: '18 min saved' },
]

const waitTimeData = [
  { time: '7:00 AM', normal: 25, improved: 8 },
  { time: '8:00 AM', normal: 30, improved: 10 },
  { time: '9:00 AM', normal: 22, improved: 7 },
  { time: '5:00 PM', normal: 28, improved: 9 },
  { time: '6:00 PM', normal: 35, improved: 12 },
]

const mockSchedule = [
  { route: 'Route 21A', times: ['7:45 AM', '8:10 AM', '8:35 AM', '9:00 AM'], crowd: 'low' },
  { route: 'Route 45B', times: ['7:50 AM', '8:15 AM', '8:40 AM', '9:05 AM'], crowd: 'medium' },
  { route: 'Route 33C', times: ['7:55 AM', '8:22 AM', '8:47 AM', '9:12 AM'], crowd: 'low' },
]

export default function BusCommuterLanding() {
  const [busStop, setBusStop] = useState('')
  const [showResults, setShowResults] = useState(false)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState('')
  const [isSignedUp, setIsSignedUp] = useState(false)

  const handleBusSearch = () => {
    if (busStop.trim()) {
      setShowResults(true)
    }
  }

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setIsSignedUp(true)
      setEmail('')
    }
  }

  const getCrowdColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-500'
      case 'medium': return 'bg-yellow-500'
      case 'high': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getCrowdText = (level: string) => {
    switch (level) {
      case 'low': return 'Not Crowded'
      case 'medium': return 'Moderately Full'
      case 'high': return 'Very Crowded'
      default: return 'Unknown'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Make Your Morning Bus Ride{' '}
            <span className="text-blue-600">Faster and Less Stressful!</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Long waits, crowded buses, and delays make commuting stressful for everyone. Our goal is to fix that.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
              Get Early Access
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-3">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Problem</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="text-red-500 mt-1 flex-shrink-0" size={20} />
                <p className="text-gray-600">Average wait times of 25-30 minutes during peak hours</p>
              </div>
              <div className="flex items-start gap-3">
                <Users className="text-red-500 mt-1 flex-shrink-0" size={20} />
                <p className="text-gray-600">Overcrowded buses making commutes uncomfortable</p>
              </div>
              <div className="flex items-start gap-3">
                <TrendingDown className="text-red-500 mt-1 flex-shrink-0" size={20} />
                <p className="text-gray-600">Unreliable schedules causing stress and delays</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Solution</h2>
            <p className="text-gray-600 mb-6">
              By adding more buses during peak hours, we reduce waiting times, prevent overcrowding, 
              and help you reach on time for school or work.
            </p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600">10 min</div>
                <div className="text-sm text-gray-600">Average Wait</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">60%</div>
                <div className="text-sm text-gray-600">Less Crowded</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">95%</div>
                <div className="text-sm text-gray-600">On Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive MVP Prototype */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Try Our Bus Finder</h2>
            <p className="text-gray-600">Enter your bus stop to see how much time you could save</p>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="text-blue-600" size={24} />
                Find Your Optimal Bus
              </CardTitle>
              <CardDescription>
                Get personalized suggestions for less crowded buses during peak hours
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter your bus stop (e.g., Main Street)"
                  value={busStop}
                  onChange={(e) => setBusStop(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleBusSearch} className="bg-blue-600 hover:bg-blue-700">
                  Find Buses
                </Button>
              </div>

              {showResults && (
                <div className="space-y-4 animate-in slide-in-from-bottom-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="text-green-600" size={20} />
                      <span className="font-semibold text-green-800">
                        Great news! Your wait time reduced from 25 min → 10 min!
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Suggested Buses for {busStop || 'Your Stop'}:</h4>
                    {mockBuses.map((bus) => (
                      <div key={bus.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                        <div className="flex items-center gap-3">
                          <Bus className="text-blue-600" size={20} />
                          <div>
                            <div className="font-medium">Bus #{bus.id}</div>
                            <div className="text-sm text-gray-600">{bus.time}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={`${getCrowdColor(bus.crowdLevel)} text-white`}>
                            {getCrowdText(bus.crowdLevel)}
                          </Badge>
                          <span className="text-sm font-medium text-green-600">{bus.waitReduction}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Wait Time Chart */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Peak Hour Improvements
          </h2>
          <Card>
            <CardHeader>
              <CardTitle>Wait Time Comparison</CardTitle>
              <CardDescription>
                See how our solution reduces wait times during peak hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  normal: {
                    label: "Normal Service",
                    color: "#ef4444",
                  },
                  improved: {
                    label: "Improved Service",
                    color: "#22c55e",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={waitTimeData}>
                    <XAxis dataKey="time" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="normal" fill="#ef4444" name="Normal Service" />
                    <Bar dataKey="improved" fill="#22c55e" name="Improved Service" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Mock Bus Schedule */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Sample Peak Hour Schedule
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {mockSchedule.map((route) => (
                <Card key={route.route}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {route.route}
                      <Badge className={`${getCrowdColor(route.crowd)} text-white`}>
                        {getCrowdText(route.crowd)}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {route.times.map((time, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                          <Clock size={16} className="text-gray-500" />
                          <span>{time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Choose Our Solution?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Shorter Waiting Times</h3>
              <p className="text-gray-600">Reduce your average wait from 25 minutes to just 10 minutes</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">More Comfortable Rides</h3>
              <p className="text-gray-600">Less crowded buses mean more space and a pleasant journey</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Reliable Arrival Times</h3>
              <p className="text-gray-600">Get to work or school on time with predictable schedules</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-blue-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              What Commuters Are Saying
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-current" size={16} />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">
                    "This idea saved me 15 minutes every day! I can finally grab coffee before work 
                    instead of rushing to catch an overcrowded bus."
                  </p>
                  <div className="font-semibold text-gray-900">- Sarah M., Daily Commuter</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-current" size={16} />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">
                    "Finally, less stress during morning rush! The buses are actually comfortable now, 
                    and I don't have to worry about being late to class."
                  </p>
                  <div className="font-semibold text-gray-900">- Mike T., College Student</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1">
              <AccordionTrigger>How will this actually help me?</AccordionTrigger>
              <AccordionContent>
                By reducing wait times, you'll get to your destination faster and more comfortably. 
                Our system optimizes bus schedules during peak hours to ensure shorter waits and less crowded rides.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>When will this be available?</AccordionTrigger>
              <AccordionContent>
                We're currently in the pilot phase and working with local transport departments. 
                Sign up for early access to be notified when we launch in your area.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Will this cost extra?</AccordionTrigger>
              <AccordionContent>
                No additional cost to commuters! This is an improvement to existing public transportation 
                services, funded through partnerships with local transit authorities.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>How accurate are the crowd predictions?</AccordionTrigger>
              <AccordionContent>
                Our system uses historical data and real-time tracking to provide accurate crowd level 
                predictions. We're continuously improving our algorithms for better accuracy.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Future Plans */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Coming Soon</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Live GPS Tracking</h3>
                <p className="text-gray-600">Real-time bus locations and arrival predictions</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Push Notifications</h3>
                <p className="text-gray-600">Get alerts about delays, schedule changes, and optimal departure times</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-purple-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Transit Partnerships</h3>
                <p className="text-gray-600">Direct collaboration with local transport departments for system-wide improvements</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sign Up Section */}
      <section className="bg-blue-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Commute?
            </h2>
            <p className="text-blue-100 mb-8">
              Join our pilot program and be the first to experience stress-free bus commuting
            </p>
            
            {!isSignedUp ? (
              <form onSubmit={handleSignUp} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white"
                  required
                />
                <Button type="submit" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  Get Early Access
                </Button>
              </form>
            ) : (
              <div className="bg-green-500 text-white p-4 rounded-lg max-w-md mx-auto">
                <CheckCircle className="mx-auto mb-2" size={24} />
                <p className="font-semibold">Thank you for signing up!</p>
                <p className="text-sm">We'll notify you when the pilot program launches in your area.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Help Us Improve</h2>
          <p className="text-gray-600 mb-8">
            Your feedback helps us build a better commuting solution for everyone
          </p>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <MessageSquare className="mr-2" size={20} />
                Give Feedback
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Share Your Feedback</DialogTitle>
                <DialogDescription>
                  Tell us what you think about our bus commuter solution
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="feedback">Your Comments</Label>
                  <Textarea
                    id="feedback"
                    placeholder="What do you think about this solution? Any suggestions?"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <Button 
                  onClick={() => {
                    setFeedback('')
                    // In a real app, you'd send this to your backend
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Submit Feedback
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 Bus Commuter Solution. Making public transportation better for everyone.
          </p>
        </div>
      </footer>
    </div>
  )
}
