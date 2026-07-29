import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Database, MessageCircle, Play, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Tutorial() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">How FlowCraft AI Works</h1>
        <p className="text-xl text-gray-400 mb-6">
          Build powerful business automation workflows without coding
        </p>
      </div>

      {/* What is FlowCraft AI */}
      <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm mb-8">
        <CardHeader>
          <CardTitle className="text-white text-2xl">What is FlowCraft AI?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            FlowCraft AI is like having a team of AI assistants that can work together automatically. 
            Instead of doing repetitive tasks manually, you connect AI agents in a visual workflow 
            that runs by itself.
          </p>
          
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
            <h3 className="text-blue-400 font-semibold mb-2">Think of it like this:</h3>
            <p className="text-gray-300">
              • Email comes in → AI reads it → AI decides what to do → AI writes response → AI sends it
              <br />
              • Customer question → AI analyzes mood → AI generates personalized answer → AI logs interaction
              <br />
              • Data file uploaded → AI processes it → AI finds insights → AI creates report → AI emails results
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Business Use Cases */}
      <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm mb-8">
        <CardHeader>
          <CardTitle className="text-white text-2xl">Real Business Uses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-green-400 font-semibold text-lg">Customer Support</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Auto-respond to common questions</li>
                <li>• Route urgent issues to humans</li>
                <li>• Generate personalized responses</li>
                <li>• Track customer satisfaction</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-purple-400 font-semibold text-lg">Content Marketing</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Write blog posts automatically</li>
                <li>• Create social media content</li>
                <li>• Generate product descriptions</li>
                <li>• Optimize for SEO</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-blue-400 font-semibold text-lg">Data Analysis</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Process sales reports</li>
                <li>• Find trends in customer data</li>
                <li>• Create executive summaries</li>
                <li>• Alert on anomalies</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-yellow-400 font-semibold text-lg">Business Operations</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Automate invoice processing</li>
                <li>• Schedule follow-up emails</li>
                <li>• Update CRM systems</li>
                <li>• Generate meeting notes</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* How to Use - Step by Step */}
      <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm mb-8">
        <CardHeader>
          <CardTitle className="text-white text-2xl">How to Build Your First Workflow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">1</div>
              <div>
                <h3 className="text-white font-semibold mb-2">Start with a Business Problem</h3>
                <p className="text-gray-300">
                  Example: "I get 50 customer emails daily and spend 3 hours responding to them"
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">2</div>
              <div>
                <h3 className="text-white font-semibold mb-2">Drag AI Agents into the Builder</h3>
                <p className="text-gray-300">
                  From the left panel, drag "Decision Agent" and "Content Generator" onto the canvas
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">3</div>
              <div>
                <h3 className="text-white font-semibold mb-2">Connect Them with Lines</h3>
                <p className="text-gray-300">
                  Click and drag from one agent to another to create the workflow flow
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">4</div>
              <div>
                <h3 className="text-white font-semibold mb-2">Test Your Workflow</h3>
                <p className="text-gray-300">
                  Click "Test Run" to see your AI agents work together on sample data
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">5</div>
              <div>
                <h3 className="text-white font-semibold mb-2">Deploy and Save Time</h3>
                <p className="text-gray-300">
                  Your workflow runs automatically, saving you hours of manual work every week
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-green-400" />
              Try it Right Now
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-4">
              Test our AI agents individually to see what they can do
            </p>
            <Link href="/test">
              <Button className="w-full bg-green-600 hover:bg-green-700">
                Test AI Agents
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>
        
        <Card className="bg-gray-900/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-400" />
              Build Your First Workflow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-4">
              Start creating your automated business workflow
            </p>
            <Link href="/workflow-builder">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Open Workflow Builder
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}