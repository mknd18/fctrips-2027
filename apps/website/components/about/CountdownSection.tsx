"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import Link from "next/link";

const calculateTimeLeft = (targetDate: Date) => {
  const difference = +targetDate - +new Date();
  let timeLeft = {
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  };

  if (difference > 0) {
    timeLeft = {
      days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(
        2,
        "0"
      ),
      hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(
        2,
        "0"
      ),
      minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(
        2,
        "0"
      ),
      seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
    };
  }

  return timeLeft;
};

const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState(
    calculateTimeLeft(new Date("2025-04-20T00:00:00"))
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(new Date("2025-04-20T00:00:00")));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-48 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Countdown to Your Next Adventure
        </motion.h2>
        <motion.p
          className="text-lg md:text-xl mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Our next big packages launches soon! Book before the timer runs out
          and get an exclusive offer with FCTRIPS.
        </motion.p>

        <div className="flex justify-center gap-6 md:gap-12 text-center">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <motion.div
              key={unit}
              className="bg-white/10 backdrop-blur-lg px-6 py-4 rounded-lg shadow-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold">{value}</div>
              <div className="uppercase text-sm tracking-widest">{unit}</div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/contact">
            <Button variant="outline" size="lg" className="rounded-4xl">
              Contact us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CountdownSection;
