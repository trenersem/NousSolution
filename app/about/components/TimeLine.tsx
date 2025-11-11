"use client";
import {
  useMotionValueEvent,
  useScroll,
  useTransform,
  motion,
} from "motion/react";
import React, { ReactNode, useEffect, useRef, useState } from "react";
import TimeLineContent from "./TimeLineContent";
import Header from "./Header";
 
interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}
 
export const Timeline = ({
     data,
     title,
     subtitle
    }: {
        data: TimelineEntry[],
        title?: ReactNode | string,
        subtitle?: ReactNode | string,

    }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
 
  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);
 
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 90%"],
  });
 
  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
 
  return (
    <div
      className="w-full bg-white dark:bg-neutral-950 font-sans md:px-10"
      ref={containerRef}
    >
      <Header />
 
      <div ref={ref}>
        <TimeLineContent
          data={data}
          height={height}
          opacityTransform={opacityTransform}
          heightTransform={heightTransform}
        />
      </div>
    </div>
  );
};