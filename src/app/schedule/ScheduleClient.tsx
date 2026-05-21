"use client";

import { useState, useEffect, useRef } from "react";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { ScheduleResponse, ScheduleItem } from "@/lib/types";

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const DAY_LABELS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAY_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface Props {
  schedule: ScheduleResponse | null;
  currentDay: string;
}

function getCurrentTimeKey() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, "0");
  const m = now.getMinutes() < 30 ? "00" : "30";
  return `${h}:${m}`;
}

export default function ScheduleClient({ schedule, currentDay }: Props) {
  const [activeDay, setActiveDay] = useState(currentDay);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const currentRef = useRef<HTMLDivElement>(null);
  const currentTimeKey = getCurrentTimeKey();

  const dayIndex = DAYS.indexOf(activeDay);

  useEffect(() => {
    const timer = setTimeout(() => {
      currentRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 300);
    return () => clearTimeout(timer);
  }, [activeDay]);

  const isCurrentSlot = (slot: ScheduleItem) =>
    activeDay === currentDay && slot.telecastTime === currentTimeKey;

  const toggle = (key: string) =>
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* ── Headless UI TabGroup for day selection ── */}
      <TabGroup
        selectedIndex={dayIndex >= 0 ? dayIndex : 0}
        onChange={(i) => setActiveDay(DAYS[i])}
      >
        {/* Sticky tab bar */}
        <div className="sticky top-14 sm:top-16 z-30 bg-[#141414] border-b border-white/[0.05] px-4 sm:px-8 py-3">
          <TabList className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {DAYS.map((day, i) => (
              <Tab
                key={day}
                className="relative shrink-0 px-3 sm:px-5 py-2 rounded-lg text-[11px] sm:text-sm font-bold whitespace-nowrap uppercase tracking-wider outline-none transition-all
                  text-gray-500 bg-[#1f1f1f] border border-transparent
                  hover:text-white hover:bg-[#252525]
                  data-[selected]:text-white data-[selected]:bg-[#E50914] data-[selected]:border-[#E50914] data-[selected]:shadow-lg data-[selected]:shadow-red-900/40"
              >
                <span className="hidden sm:inline">{DAY_LABELS[i]}</span>
                <span className="sm:hidden">{DAY_SHORT[i]}</span>
                {/* Live dot for today */}
                {day === currentDay && (
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-green-400 live-dot" />
                )}
              </Tab>
            ))}
          </TabList>
        </div>

        {/* ── Tab content panels ── */}
        <TabPanels className="px-4 sm:px-8 py-5">
          {DAYS.map((day, dayIdx) => {
            const slots: ScheduleItem[] = schedule?.response?.[dayIdx]?.schedules ?? [];

            return (
              <TabPanel key={day}>
                {slots.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <div className="w-16 h-16 rounded-full bg-[#1f1f1f] flex items-center justify-center">
                      <svg className="w-7 h-7 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                      </svg>
                    </div>
                    <p className="text-gray-500 text-sm">No schedule available for {DAY_LABELS[dayIdx]}.</p>
                  </div>
                ) : (
                  <div className="border border-white/[0.07] rounded-2xl overflow-hidden">
                    {/* Column headers */}
                    <div className="hidden sm:grid grid-cols-[8rem_1fr] bg-[#1a1a1a] border-b border-white/[0.06] px-4 sm:px-6 py-3">
                      <span className="text-gray-600 text-[10px] font-bold uppercase tracking-widest">Time</span>
                      <span className="text-gray-600 text-[10px] font-bold uppercase tracking-widest pl-8">Programme</span>
                    </div>

                    {/* Schedule rows */}
                    {slots.map((slot, i) => {
                      const isCurrent = isCurrentSlot(slot);
                      const key = `${day}-${i}`;
                      const isOpen = isCurrent || !!expanded[key];

                      return (
                        <div
                          key={key}
                          ref={isCurrent ? currentRef : undefined}
                          className={`relative flex flex-col sm:grid sm:grid-cols-[8rem_1fr] border-b border-white/[0.05] last:border-b-0 transition-colors ${
                            isCurrent ? "bg-[#E50914]/8" : "hover:bg-white/[0.02]"
                          }`}
                        >
                          {/* Time */}
                          <div className={`flex items-center gap-2 px-4 sm:px-6 pt-3 pb-1 sm:py-4 shrink-0 font-mono text-sm ${
                            isCurrent ? "text-[#E50914] font-bold" : "text-gray-600"
                          }`}>
                            {isCurrent && (
                              <span className="inline-flex items-center gap-1 text-[9px] font-black bg-[#E50914] text-white px-1.5 py-0.5 rounded-sm uppercase tracking-widest shrink-0">
                                LIVE
                              </span>
                            )}
                            {slot.telecastTime}
                          </div>

                          {/* Content */}
                          <div className="relative pl-8 sm:pl-8 pr-4 sm:pr-6 pb-3 sm:py-4 sm:border-l sm:border-white/[0.05]">
                            {/* Timeline dot */}
                            <div className={`absolute left-[-0.6rem] sm:left-[-0.6rem] top-4 sm:top-1/2 sm:-translate-y-1/2 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                              isCurrent
                                ? "bg-[#E50914] border-[#E50914] shadow-[0_0_12px_rgba(229,9,20,0.6)]"
                                : "bg-[#1f1f1f] border-[#3a3a3a]"
                            }`}>
                              {isCurrent && <span className="w-2 h-2 rounded-full bg-white" />}
                            </div>

                            {/* Program name */}
                            <button
                              onClick={() => toggle(key)}
                              className={`w-full text-left text-sm font-semibold leading-snug transition-colors ${
                                isCurrent ? "text-white" : "text-gray-300 hover:text-white"
                              }`}
                            >
                              {slot.programName}
                            </button>

                            {/* Speaker (expanded) */}
                            {isOpen && slot.anchorSpeakerName && (
                              <p className={`mt-1 text-xs leading-snug ${
                                isCurrent ? "text-[#E50914]/70" : "text-gray-600"
                              }`}>
                                {slot.anchorSpeakerName}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </TabPanel>
            );
          })}
        </TabPanels>
      </TabGroup>
    </div>
  );
}
