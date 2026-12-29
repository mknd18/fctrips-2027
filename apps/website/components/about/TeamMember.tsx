"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const teamMembers = [
  {
    name: "Abhishek Sharma",
    role: "Founder & Director",
    image: "/images/team/abhishek-sharma.jpg",
    email: "abhishek@fctrips.com",
    linkedin: "https://www.linkedin.com/in/abhishek-sharma-815191228/",
  },
  {
    name: "Vivek Gautam",
    role: "Director",
    image: "/images/team/vivek-gautam.jpg",
    email: "vivek@fctrips.com",
    linkedin: "https://www.linkedin.com/in/vivek-gautam-6a44731b1/",
  },
  {
    name: "Heena Manhas",
    role: "International Tours Lead",
    image: "/images/team/heena-manhas.jpeg",
    email: "connect@fctrips.com",
    linkedin: "https://www.linkedin.com/in/heena-manhas-29b91810a/",
  },
  {
    name: "Mukesh Kumar (O.S)",
    role: "IT & Marketing Services",
    image: "/images/team/mukesh.jpeg",
    email: "connect@webavtar.com",
    linkedin: "https://www.linkedin.com/in/mukesh-kumar-33a467329/",
  },
];

export default function TeamMember() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950 text-center">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-4 max-w-full text-gray-900 dark:text-white"
        >
          Meet Our <span className="text-primary">Travel Experts</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 dark:text-gray-400 mb-12 max-w-full"
        >
          The passionate team behind unforgettable travel stories.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-secondary/10 rounded-xl p-6 shadow-md hover:shadow-lg transition"
            >
              <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {member.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {member.role}
              </p>
              <div className="flex justify-center gap-4 mt-4">
                <a
                  href={`mailto:${member.email}`}
                  className="text-primary hover:opacity-80"
                >
                  <Mail size={20} />
                </a>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:opacity-80"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-linkedin-icon lucide-linkedin"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
