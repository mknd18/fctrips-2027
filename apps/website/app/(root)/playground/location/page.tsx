"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function SmartLocation() {
  const [location, setLocation] = useState<string>("Fetching location...");

  useEffect(() => {
    if ("geolocation" in navigator) {
      console.log("navigator.geolocation", navigator.geolocation);

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`Latitude: ${latitude}, Longitude: ${longitude}`);
        },
        async () => {
          try {
            const res = await axios.get("https://ipapi.co/json/");
            setLocation(
              `${res.data.city}, ${res.data.region}, ${res.data.country_name}`
            );
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
          } catch (error) {
            setLocation("Unable to fetch location.");
          }
        }
      );
    } else {
      setLocation("Geolocation is not supported.");
    }
  }, []);

  return (
    <div className="p-36 border rounded shadow">
      <h2 className="text-lg font-semibold">Your Location</h2>
      <p>{location}</p>
    </div>
  );
}
