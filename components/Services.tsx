"use client";
 
import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
 
export function Services() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));
 
  return (
    <section
        className="relative w-full py-20"
    >
      <h1 className="heading">
        Services
      </h1>
      <Carousel items={cards} />
    </section>
  );
}
 
const DummyContent = () => {
  return (
    <>
      {[...new Array(3).fill(1)].map((_, index) => {
        return (
          <div
            key={"dummy-content" + index}
            className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
          >
            <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
              <span className="font-bold text-neutral-700 dark:text-neutral-200">
                The first rule of Apple club is that you boast about Apple club.
              </span>{" "}
              Keep a journal, quickly jot down a grocery list, and take amazing
              class notes. Want to convert those notes to text? No problem.
              Langotiya jeetu ka mara hua yaar is ready to capture every
              thought.
            </p>
            <img
              src="https://assets.aceternity.com/macbook.png"
              alt="Macbook mockup from Aceternity UI"
              height="500"
              width="500"
              className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
            />
          </div>
        );
      })}
    </>
  );
};
 
const data = [
  {
    category: "Assembly",
    title: "Assemble or disassemble furniture items by unboxing, building, and any cleanup.",
    src: "https://images.unsplash.com/photo-1738679616159-59dd8542a5ba?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1288",
    content: <DummyContent />,
  },
  {
    category: "Mounting",
    title: "Securely mount your TV, shelves, art, mirrors, dressers, and more.",
    src: "https://images.unsplash.com/photo-1671334649776-e91c9b67488f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670",
    content: <DummyContent />,
  },
  {
    category: "Home Repairs",
    title: "Home improvements like plumbing, electrical, and appliance installation.",
    src: "https://images.unsplash.com/photo-1731168273756-e02cae42265b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1287",
    content: <DummyContent />,
  },
 
  {
    category: "Painting",
    title: "Paint walls, ceilings, molding, and doors; includes prep and cleanup.",
    src: "https://images.unsplash.com/photo-1599619585752-c3edb42a414c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670",
    content: <DummyContent />,
  },
  {
    category: "Outdoor Help",
    title: "Get fall-ready with leaf removal, gutter cleaning, and hedge trimming to prep your yard for the season.",
    src: "https://images.unsplash.com/photo-1761415451360-3847fc21bc79?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2671",
    content: <DummyContent />,
  },
  {
    category: "Moving",
    title: "Moving help such as packing/unpacking, loading, and lifting heavy items.",
    src: "https://images.unsplash.com/photo-1657049199023-87fb439d47c5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2671",
    content: <DummyContent />,
  },
];