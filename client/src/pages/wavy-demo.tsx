import { WavyBackground } from "@/components/ui/wavy-background";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowLeft, Sparkles, Zap, Brain } from "lucide-react";

export default function WavyDemo() {
  const [, setLocation] = useLocation();

  return (
    <div className="relative">
      {/* Back button overlay */}
      <div className="absolute top-4 left-4 z-50">
        <Button
          variant="outline"
          onClick={() => setLocation("/")}
          className="bg-black/50 backdrop-blur-md text-white border-white/20 hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
      </div>

      {/* Demo 1: Default Configuration */}
      <WavyBackground className="max-w-4xl mx-auto pb-40">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-bold">
            Wavy Background Demo
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Beautiful animated waves using canvas technology with customizable colors and effects
          </p>
          <div className="flex gap-4 justify-center pt-6">
            <Button
              size="lg"
              className="bg-white text-black hover:bg-white/90"
              onClick={() => setLocation("/dashboard")}
            >
              <Brain className="w-5 h-5 mr-2" />
              Launch Dashboard
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white/30 hover:bg-white/10"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Learn More
            </Button>
          </div>
        </div>
      </WavyBackground>

      {/* Demo 2: Custom Colors */}
      <WavyBackground
        containerClassName="h-screen"
        className="max-w-4xl mx-auto"
        colors={["#ff0080", "#7928ca", "#ff4d4d", "#0070f3", "#00dfd8"]}
        waveWidth={60}
        backgroundFill="rgb(17, 24, 39)"
        blur={5}
        speed="slow"
        waveOpacity={0.4}
      >
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-4">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-white text-sm font-medium">Custom Color Palette</span>
          </div>
          <h2 className="text-3xl md:text-5xl text-white font-bold">
            Vibrant Color Waves
          </h2>
          <p className="text-base md:text-lg text-white/70 max-w-xl mx-auto">
            Customize wave colors, blur intensity, speed, and opacity to match your brand
          </p>
        </div>
      </WavyBackground>

      {/* Demo 3: Fast Animation */}
      <WavyBackground
        containerClassName="h-screen"
        className="max-w-4xl mx-auto"
        colors={["#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"]}
        waveWidth={40}
        backgroundFill="rgb(0, 0, 0)"
        blur={2}
        speed="fast"
        waveOpacity={0.6}
      >
        <div className="text-center space-y-6">
          <h2 className="text-3xl md:text-5xl text-white font-bold">
            Dynamic Fast Waves
          </h2>
          <p className="text-base md:text-lg text-white/70 max-w-xl mx-auto">
            High-speed animation with sharp edges for energetic interfaces
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-6">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="text-2xl font-bold text-white">50+</div>
              <div className="text-sm text-white/60">Wave Patterns</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="text-2xl font-bold text-white">∞</div>
              <div className="text-sm text-white/60">Color Combinations</div>
            </div>
          </div>
        </div>
      </WavyBackground>
    </div>
  );
}