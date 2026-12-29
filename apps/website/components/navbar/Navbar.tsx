"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/button";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./MobileMenu"; // Import MobileMenu

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 ml-2.5">
          <Image
            src="/images/fctrips-logo.png"
            alt="FCTRIPS"
            width={117}
            height={80}
            priority
            className={`bg-primary-dark p-4 ${isScrolled ? "hidden" : ""}`}
          />
          <span
            className={`text-[clamp(1.1rem,10vw,1.3rem)] font-extrabold hidden ${
              isScrolled
                ? "!flex bg-gradient-to-r from-primary-dark to-secondary text-transparent bg-clip-text"
                : "text-white"
            }`}
          >
            FCTRIPS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <DesktopMenu isScrolled={isScrolled} />

        {/* Send Query Button (Desktop) */}
        <div className="hidden md:block mr-2.5">
          <Button
            variant={isScrolled ? "primaryGradient" : "primary"}
            size="sm"
            className="rounded-4xl"
          >
            <Link href="/contact">Send Query</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <MobileMenu isScrolled={isScrolled} />
        </div>
      </div>
    </header>
  );
}
