"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Plane, Users, Globe, Star } from "lucide-react";

const stats = [
  { id: 1, icon: Plane, value: 500, label: "Trips Organized" },
  { id: 2, icon: Users, value: 1500, label: "Happy Travelers" },
  { id: 3, icon: Globe, value: 35, label: "Destinations Covered" },
  { id: 4, icon: Star, value: 4.7, label: "Average Rating" },
];

const Counter = ({ target }: { target: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 10);

      const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
          clearInterval(counter);
          setCount(target);
        } else {
          setCount(Math.floor(start));
        }
      }, 10);
    }
  }, [isInView, target]);

  return <span ref={ref}>{count}</span>;
};

export default function StatsSection() {
  return (
    <section className="bg-primary-dark py-16 text-secondary">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* <h2 className="text-3xl md:text-4xl font-bold mb-10">
          Why Choose <span className="text-primary">FCTRIPS?</span>
        </h2> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: stat.id * 0.2 }}
              className="flex flex-col items-center"
            >
              <stat.icon className="w-12 h-12 mb-4 text-secondary" />
              <h3 className="text-3xl font-bold">
                <Counter target={stat.value} />
                {stat.label === "Average Rating" ? "" : "+"}
              </h3>
              <p className="mt-2 text-sm text-secondary/90">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
