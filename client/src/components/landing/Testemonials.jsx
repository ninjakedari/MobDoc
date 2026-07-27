import React from "react";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { cn } from "@/lib/utils";
import SocialProof from "./sections/SocialProof";

const Testemonials = () => {
  const content = [
    {
  quote:
    "MobDoc saved us countless hours by generating clear, structured documentation for our mobile application. Instead of maintaining docs manually, our team can now focus entirely on building features.",
  name: "Sarah Chen",
  designation: "Senior Mobile Engineer",
  src: "/sarah.webp",
},
{
  quote:
    "The AI understands our Android and Flutter projects surprisingly well. The generated documentation is clean, organized, and makes onboarding new developers much faster.",
  name: "Michael Rodriguez",
  designation: "Android Developer",
  src: "/michael.webp",
},
{
  quote:
    "Our documentation used to become outdated within weeks. With MobDoc, every release is accompanied by fresh documentation that accurately reflects the current state of the application.",
  name: "Emily Johnson",
  designation: "Technical Lead",
  src: "/emily.webp",
},
{
  quote:
    "What impressed me most is the consistency. Whether it's architecture overviews, API references, or feature documentation, MobDoc delivers professional results with almost no manual editing.",
  name: "David Kim",
  designation: "Full Stack Developer",
  src: "/david.webp",
},
{
  quote:
    "The interface is intuitive, the workflow is seamless, and the documentation quality exceeded our expectations. It's become an essential part of our mobile development process.",
  name: "Sophia Martinez",
  designation: "Software Engineer",
  src: "/sophia.webp",
},
{
  quote:
    "We've tried several documentation tools, but MobDoc stands out because it actually understands project structure. The generated docs are readable, comprehensive, and production-ready.",
  name: "James Anderson",
  designation: "Mobile Solutions Architect",
  src: "/james.webp",
},
  ];
  const [activeIndex, setActiveIndex] = React.useState(-1);

  return (
    <div className="h-full w-full px-4">
      {/* Section Heading */}
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <h2
          className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Trusted by Developers Who Ship
        </h2>
        <p className="text-lg font-light text-slate-600">
          See what engineers and developers are saying about MobDoc.
        </p>
      </div>

      <div className="py-5">
        <SocialProof />
      </div>

      {/* <AnimatedTestimonials testimonials={content} autoplay={false} /> */}
      {/* Masonry Grid */}
      <div className="mx-auto mt-12 grid max-w-300 grid-cols-1 items-end gap-10 sm:grid-cols-2 md:grid-cols-3">
        {content.map((testimonial, index) => (
          <div
            key={index}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(-1)}
            className={cn(
              "relative flex h-fit flex-col items-start rounded-lg p-10",
              activeIndex === index ? "blur-none" : "blur-xs",
              activeIndex === -1
                ? "blur-none"
                : "transition-all duration-200 ease-in",
            )}
          >
            <div className="absolute top-2 -left-2 w-[105%] border border-dashed border-neutral-200"></div>
            <div className="absolute -top-2 left-2 h-[105%] border border-dashed border-neutral-200"></div>
            <div className="absolute -top-2 right-2 h-[105%] border border-dashed border-neutral-200"></div>
            <div className="absolute bottom-2 -left-2 w-[105%] border border-dashed border-neutral-200"></div>
            <div className="absolute top-2 left-3">
              <svg
                stroke="currentColor"
                fill="currentColor"
                stroke-width="0"
                viewBox="0 0 512 512"
                class="absolute top-2 left-2 text-neutral-200"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z"></path>
              </svg>
            </div>

            <p className="mb-4 text-gray-600">{testimonial.quote}</p>

            <div className="flex items-center justify-center gap-3">
              <div className="img">
                <img
                  src={testimonial.src}
                  alt={testimonial.name}
                  className="size-13 rounded-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <h3 className="text-md font-semibold text-shadow-2xs">
                  {testimonial.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {testimonial.designation}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testemonials;
