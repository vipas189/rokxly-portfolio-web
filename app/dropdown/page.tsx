"use client";
import { useState } from "react";
import { contentDivProps, titleDivProps, dropdownProps } from "./types";
import faqItems from "./faq.json";

export default function Dropdowns() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-2 p-5">
      {faqItems.map((item, i) => (
        <Dropdown
          key={i}
          titleValue={item.title}
          contentValue={item.content}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex((prev) => (prev === i ? null : i))}
        />
      ))}
    </div>
  );
}

function Dropdown({
  titleValue,
  contentValue,
  isOpen,
  onToggle,
}: dropdownProps) {
  const [phase, setPhase] = useState<"closed" | "opening" | "open" | "closing">(
    "closed",
  );

  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen && phase === "open") {
      setPhase("closing");
    }
    if (!isOpen && phase === "opening") {
      setPhase("closed");
    }
  }

  return (
    <div>
      <TitleDiv
        value={titleValue}
        phase={phase}
        setPhase={setPhase}
        onToggle={onToggle}
      />
      <ContentDiv value={contentValue} phase={phase} setPhase={setPhase} />
    </div>
  );
}

function TitleDiv({ value, phase, setPhase, onToggle }: titleDivProps) {
  return (
    <div
      onTransitionEnd={() => {
        if (phase === "opening") setPhase("open");
      }}
      onClick={() => {
        onToggle();
        switch (phase) {
          case "closed":
            setPhase("opening");
            break;
          case "opening":
            setPhase("closed");
            break;
          case "open":
            setPhase("closing");
            break;
          case "closing":
            setPhase("open");
            break;
        }
      }}
      className={`cursor-pointer border-gray-300 border flex flex-row items-center h-16 w-full justify-between bg-white text-zinc-950 pl-8 pr-8 transition-[border-radius] duration-75 ${
        phase !== "closed" ? "rounded-t-lg" : "rounded-lg"
      }`}
    >
      <p>{value}</p>
      <p
        className={`transition-all ${
          phase !== "closed" ? "-rotate-90" : "rotate-90"
        }`}
      >
        ▶
      </p>
    </div>
  );
}

function ContentDiv({ value, phase, setPhase }: contentDivProps) {
  return (
    <div
      onTransitionEnd={() => {
        if (phase === "closing") setPhase("closed");
      }}
      className={`grid overflow-hidden border-gray-300 border-b border-l border-r transition-[grid-template-rows] bg-gray-50 text-zinc-950 px-8 rounded-b-lg ${
        phase === "open" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      } 
      ${(phase === "closed" || phase === "opening") && "border-none"}`}
    >
      <div
        className={`overflow-hidden flex items-end transition-[padding] ${
          phase === "open" ? "py-4" : "py-0"
        }`}
      >
        <p>{value}</p>
      </div>
    </div>
  );
}
