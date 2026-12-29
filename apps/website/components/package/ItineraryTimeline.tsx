"use client";
import { useState } from "react";
import { ITimelineDayProps } from "@/types/package";
import { BedDouble, Utensils } from "lucide-react";

export default function ItineraryTimeline({
  itineraryItem,
  index,
}: //   isNotLastDay = false,
ITimelineDayProps) {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <div className="relative ">
      {/* pl-5 md:pl-10 */}
      {/* Pointed timeline bullet */}
      {/* <div className="absolute left-0 top-6 flex items-center justify-center w-3 h-3 transform translate-x-1/2 z-10">
        <div className="relative">
          <div className="w-3 h-3 bg-secondary flex items-center justify-center text-xs font-bold rounded-full">
          </div>
        </div>
      </div>
      {isNotLastDay && (
        <div className="absolute left-3 top-11 w-0.5 bg-gray-100 h-full"></div>
      )} */}

      {/* Card Container */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 border border-gray-200 text-sm tracking-wide">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left p-5"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-neutral-700 flex flex-col mt-0">
              <span className="bg-secondary text-white text-sm font-bold w-fit mb-1 px-2">
                {itineraryItem.day}
              </span>
              <span>{itineraryItem.title}</span>
            </h3>
            {/* Arrow Rotation */}
            <div
              className={`transform transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            >
              <svg
                className="w-5 h-5 text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </button>

        {/* Content Panel */}
        <div
          className={`transition-[max-height] duration-500 ease-in-out overflow-hidden ${
            isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-5 pb-5">
            <p className="text-gray-700 mb-4 text-sm tracking-wide">
              {itineraryItem.description}
            </p>

            {itineraryItem.stay && (
              <div className="text-sm tracking-wide flex gap-2 items-center my-2">
                <BedDouble className="text-primary w-4 h-4" />
                <span className="text-sm font-semibold text-primary ">
                  STAY:
                </span>
                <span className="text-xs pl-2">{itineraryItem.stay}</span>
              </div>
            )}

            {itineraryItem.meals && (
              <div className="flex gap-2 items-center my-2">
                <Utensils className="text-primary w-4 h-4" />
                <span className="text-sm font-semibold text-primary ">
                  MEALS:
                </span>
                <span className="text-xs pl-2">{itineraryItem.meals}</span>
              </div>
            )}

            {itineraryItem.highlights &&
              itineraryItem.highlights.length > 0 && (
                <div className="bg-gray-50 p-4 rounded-lg mt-4">
                  <h4 className="text-sm font-semibold link-primary mb-2">
                    HIGHLIGHTS:
                  </h4>
                  <ul className="space-y-2 m-0">
                    {itineraryItem.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className={`flex items-start transition-all duration-500 ${
                          isOpen
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-3 opacity-0"
                        }`}
                        style={{ transitionDelay: `${i * 100}ms` }}
                      >
                        <span className="text-foreground mr-2">•</span>
                        <span className="text-gray-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}
