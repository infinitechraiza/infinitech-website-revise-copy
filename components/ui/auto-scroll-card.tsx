"use client";

import React, { useEffect, useRef } from "react";
import {
  Monitor,
  Smartphone,
  CreditCard,
  Camera,
  Video,
  Share2,
} from "lucide-react";

interface Plan {
  name: string;
  icon: React.ReactNode;
}

interface AutoScrollPlanCardsProps {
  plans: Record<string, any>;
  selectedPlan: string;
  onPlanSelect: (planName: string) => void;
  direction?: "left" | "right";
}

const AutoScrollPlanCards: React.FC<AutoScrollPlanCardsProps> = ({
  plans,
  selectedPlan,
  onPlanSelect,
  direction = "right",
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPosition =
      direction === "right" ? 0 : scrollContainer.scrollWidth / 2;
    scrollContainer.scrollLeft = scrollPosition;

    let animationFrameId: number;

    const scroll = () => {
      if (!scrollContainer) return;

      if (direction === "right") {
        scrollPosition += 0.5;
        if (scrollPosition >= scrollContainer.scrollWidth / 2) {
          scrollPosition = 0;
        }
      } else {
        scrollPosition -= 0.5;
        if (scrollPosition <= 0) {
          scrollPosition = scrollContainer.scrollWidth / 2;
        }
      }

      scrollContainer.scrollLeft = scrollPosition;
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [direction]);

  const getIconForPlan = (planName: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      website: <Monitor className="w-6 h-6" />,
      mobile: <Smartphone className="w-6 h-6" />,
      juantap: <CreditCard className="w-6 h-6" />,
      photography: <Camera className="w-6 h-6" />,
      multimedia: <Video className="w-6 h-6" />,
      social: <Share2 className="w-6 h-6" />,
    };
    return iconMap[planName];
  };

  const planNames = Object.keys(plans);
  const duplicatedPlans = [...planNames, ...planNames];

  return (
    <div className="relative overflow-hidden">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-hidden"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {duplicatedPlans.map((name, index) => (
          <div
            key={`${name}-${index}`}
            onClick={() => onPlanSelect(name)}
            className={`
              flex-shrink-0 w-32 h-32 rounded-lg cursor-pointer
              transition-all duration-300 flex flex-col items-center justify-center gap-2
              ${
                selectedPlan === name
                  ? "bg-blue-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }
            `}
          >
            {getIconForPlan(name)}
            <span className="text-sm font-medium capitalize">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AutoScrollPlanCards;
