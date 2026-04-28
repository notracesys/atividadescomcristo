
"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function SectionWrapper({ 
  children, 
  className,
  id 
}: { 
  children: React.ReactNode; 
  className?: string;
  id?: string;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "section-animate py-16 md:py-24 px-6 md:px-12",
        isVisible && "visible",
        className
      )}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
}
