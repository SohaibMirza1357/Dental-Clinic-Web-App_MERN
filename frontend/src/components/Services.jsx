import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

// 1. Move the image mapping outside the component to keep the code clean
const IMAGE_MAP = {
  "Root Canal": "/root-canal.jpg",
  "Teeth Whitening": "/teeth-polish.jpeg",
  "Dental Implant": "/filling.jpg",
  "Braces": "/clearpath-aligner.webp",
  "General Checkup": "/scaling.jpg"
};

export default function Services() {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 1,
      spacing: 15,
    },
    breakpoints: {
      "(min-width: 640px)": {
        slides: { perView: 2, spacing: 15 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 3, spacing: 15 },
      },
    },
  });

  // Autoplay logic
  useEffect(() => {
    const interval = setInterval(() => {
      instanceRef.current?.next();
    }, 3500);
    return () => clearInterval(interval);
  }, [instanceRef]);

  // Fetch treatments
  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const res = await fetch("/api/treatments");
        const data = await res.json();
        setServices(data);
      } catch (err) {
        console.error("Failed to fetch treatments:", err);
      }
    };
    fetchTreatments();
  }, []);

  const handleAppointmentClick = () => {
    navigate("/bookappointment");
  };

  return (
    <section className="py-16 bg-white dark:bg-black transition-colors duration-300">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-[#661043] dark:text-pink-500 mb-12">
        Our Featured Services
      </h2>
      
      <div className="overflow-hidden px-4">
        {/* The 'key' helps Keen Slider re-initialize once data arrives */}
        <div ref={sliderRef} key={services.length} className="keen-slider">
          {services.map((s, i) => {
            // Determine which image to show
            const displayImage =  IMAGE_MAP[s.name] || "/default-treatment.jpg";

            return (
              <div
                key={s._id || i}
                className="keen-slider__slide bg-blue-50 dark:bg-gray-800 rounded-xl shadow-md p-4 transition-colors duration-300"
              >
                <img
                  src={displayImage}
                  alt={s.name}
                  className="w-full h-64 object-cover rounded-t-xl"
                />
                <div className="p-4 flex flex-col items-start">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">
                    {s.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {s.description}
                  </p>
                  <button
                    onClick={handleAppointmentClick}
                    className="mt-auto bg-[#661043] text-white px-4 py-2 rounded hover:bg-[#47062b] text-sm"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}