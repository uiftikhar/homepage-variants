"use client";
import { useState } from "react";
import { HeroVariant1 } from "@/components/HeroVariant1";
import { HeroVariant2 } from "@/components/HeroVariant2";
import { Button } from "@/components/ui/button";

export default function App() {
  const [variant, setVariant] = useState<1 | 2>(1);

  return (
    <div className="relative">
      {/* Variant Switcher - Fixed Position */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-gray-900 rounded-full shadow-lg p-2 flex items-center gap-2">
        <Button
          size="sm"
          variant={variant === 1 ? "default" : "ghost"}
          onClick={() => setVariant(1)}
          className={variant === 1 ? "" : "text-white hover:text-white hover:bg-gray-800"}
        >
          Variant 1
        </Button>
        <Button
          size="sm"
          variant={variant === 2 ? "default" : "ghost"}
          onClick={() => setVariant(2)}
          className={variant === 2 ? "" : "text-white hover:text-white hover:bg-gray-800"}
        >
          Variant 2
        </Button>
      </div>

      {/* Hero Variants */}
      {variant === 1 ? <HeroVariant1 /> : <HeroVariant2 />}
    </div>
  );
}
