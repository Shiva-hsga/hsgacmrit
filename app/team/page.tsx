"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Camera,
  Hash,
  MapPin,
  Users,
  X,
  ZoomIn,
} from "lucide-react";

interface Member {
  name: string;
  role: string;
  id: string;
  image: string;
}

interface StateEventPhoto {
  src: string;
  caption: string;
}

interface StateEventBlogSection {
  heading?: string;
  content: string;
}

interface StateLevelEvent {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  author: string;
  summary: string;
  photos: StateEventPhoto[];
  blog: StateEventBlogSection[];
}

// --- State Level Events Data (Add your event photos & blog write-up below) ---
const STATE_LEVEL_EVENTS: StateLevelEvent[] = [
  {
    id: "SLE-01",
    title: "Telangana State Level Scouts & Guides Camp",
    category: "State Level Event",
    date: "Add Event Date",
    location: "Telangana State",
    author: "HSGA CMRIT Unit",
    summary:
      "Placeholder entry for your State Level Event. Share your event photos and write-up to replace this sample card.",
    photos: [
      {
        src: "/cmrit-campus.jpg",
        caption: "Event Highlight Photo 1 (replace with your event photo)",
      },
    ],
    blog: [
      {
        heading: "Event Overview",
        content:
          "Add your state-level event story here—how the CMRIT Rover & Ranger unit prepared, represented the institution at the state level, and collaborated with units across Telangana.",
      },
      {
        heading: "Key Highlights & Takeaways",
        content:
          "Share key activities, leadership sessions, community service milestones, awards or recognitions received, and memorable moments from the contingent.",
      },
    ],
  },
];

// --- Data Configuration ---
const FACULTY = {
  name: "Dr. Putta Praveen Reddy",
  role: "HSGA Coordinator",
  id: "FAC-001",
  image: "/team/FAC-001-Dr-Putta-Praveen-Reddy.jpg",
};

const BATCH_2024_2025 = [
  { name: "M. Shiva Kumar", role: "Student Coordinator", id: "24-001", image: "/team/24-001-M-Shiva-Kumar.jpg" },
  { name: "Pavan Bantu", role: "Student Coordinator", id: "24-002", image: "/team/24-002-Pavan-Bantu.jpg" },
  { name: "Abhinav Karthik", role: "Student Coordinator", id: "24-003", image: "/team/24-003-Abhinav-Karthik.jpg" },
  { name: "Yogeeshwara Pavan Kumar", role: "Student Coordinator", id: "24-004", image: "/team/24-004-Yogeeshwara-Pavan-Kumar.jpg" },
  { name: "Varala Jaya Prakash", role: "Student Coordinator", id: "24-005", image: "/team/24-005-Varala-Jaya-Prakash.jpg" },
  { name: "Mallesh", role: "Student Coordinator", id: "24-006", image: "/team/24-006-Mallesh.jpg" },
  { name: "Sri Vardhan", role: "Student Coordinator", id: "24-007", image: "/team/24-007-Sri-Vardhan.jpg" },
  { name: "Sathwika Golanakonda", role: "Student Coordinator", id: "24-008", image: "/team/24-008-Sathwika-Golanakonda.jpg" },
  { name: "Sritha Nallamala", role: "Student Coordinator", id: "24-009", image: "/team/24-009-Sritha-Nallamala.png" },
  { name: "Sai Sree Mallempati", role: "Student Coordinator", id: "24-010", image: "/team/24-010-Sai-Sree-Mallempati.jpg" },
  { name: "Pranavi", role: "Student Coordinator", id: "24-011", image: "/team/24-011-Pranavi.jpg" },
  { name: "Kalyan", role: "Student Coordinator", id: "24-012", image: "/team/24-012-Kalyan.jpg" },
];

const BATCH_2022_2023 = [
  { name: "Sri Bhavith Bodike", role: "Student Coordinator", id: "22-001", image: "/team/22-001-Sri-Bhavith-Bodike.jpg" },
  { name: "V. Uthej Reddy", role: "Student Coordinator", id: "22-002", image: "/team/22-002-V-Uthej-Reddy.jpg" },
  { name: "Thimmishetty Varshini", role: "Student Coordinator", id: "22-003", image: "/team/22-003-Thimmishetty-Varshini.jpg" },
  { name: "Janavi", role: "Student Coordinator", id: "22-004", image: "/team/22-004-Janavi.jpg" },
  { name: "K. Sumith", role: "Student Coordinator", id: "22-005", image: "/team/22-005-K-Sumith.jpg" },
  { name: "Adepu Ruthvik Chandran", role: "Student Coordinator", id: "22-006", image: "/team/22-006-Adepu-Ruthvik-Chandran.jpg" },
  { name: "Nithin N", role: "Student Coordinator", id: "22-007", image: "/team/22-007-Nithin-N.jpg" },
  { name: "Mrinal Devi", role: "Student Coordinator", id: "22-008", image: "/team/22-008-Mrinal-Devi.jpg" },
  { name: "Mengarthi Udaycharan", role: "Student Coordinator", id: "22-009", image: "/team/22-009-Mengarthi-Udaycharan.jpg" },
  { name: "T. Vishnuvardhan Reddy", role: "Student Coordinator", id: "22-010", image: "/team/22-010-T-Vishnuvardhan-Reddy.jpg" },
  { name: "Voorukonda Shiva Reddy", role: "Student Coordinator", id: "22-011", image: "/team/22-011-Voorukonda-Shiva-Reddy.jpg" },
  { name: "Sampath", role: "Student Coordinator", id: "22-012", image: "/team/22-012-Sampath.jpg" },
];

const BATCH_2020_2021 = [
  { name: "Ch. Ravi Kiran", role: "Student Coordinator", id: "20-001", image: "/team/20-001-Ch-Ravi-Kiran.jpg" },
  { name: "B. Sai Siddhartha", role: "Student Coordinator", id: "20-002", image: "/team/20-002-B-Sai-Siddhartha.jpg" },
  { name: "Kartan Shiva Shenkar", role: "Student Coordinator", id: "20-003", image: "/team/20-003-Kartan-Shiva-Shenkar.jpg" },
  { name: "Tarun Koduru", role: "Student Coordinator", id: "20-004", image: "/team/20-004-Tarun-Koduru.jpg" },
];

const BATCH_2026_2027: Member[] = [
  { name: "K.Sanjana", role: "Student Coordinator", id: "26-001", image: "/team/26-001-Sanjana.jpg" },
  { name: "B.Ruthwik Goud", role: "Student Coordinator", id: "26-002", image: "/team/26-002-Rithwik.jpg" },
];


export default function TeamPage() {
  const [activeTab, setActiveTab] = useState<"coordinators" | "state-events">(
    "coordinators"
  );

  useEffect(() => {
    const syncTabFromHash = () => {
      if (window.location.hash === "#state-events") {
        setActiveTab("state-events");
      } else if (window.location.hash === "#coordinators") {
        setActiveTab("coordinators");
      }
    };

    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);
    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, []);

  const selectTab = (tab: "coordinators" | "state-events") => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      window.history.replaceState(
        null,
        "",
        tab === "state-events" ? "#state-events" : "#coordinators"
      );
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 pb-20 md:pb-24 overflow-x-hidden">
      
      {/* --- Top Navigation --- */}
      <nav className="border-b border-zinc-100 bg-white sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-zinc-500 hover:text-sky-600 transition-colors">
            <ArrowLeft size={18} />
            <span className="text-sm font-bold">Back to Home</span>
          </Link>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            HSGA CMRIT Team
          </div>
        </div>
      </nav>

      {/* --- Section Switcher Tabs --- */}
      <div className="border-b border-zinc-100 bg-zinc-50/70">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => selectTab("coordinators")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest transition-all border ${
              activeTab === "coordinators"
                ? "bg-zinc-900 text-white border-zinc-900 shadow-sm"
                : "bg-white text-zinc-600 border-zinc-200 hover:border-sky-400 hover:text-sky-600"
            }`}
          >
            <Users size={14} />
            Team Coordinators
          </button>
          <button
            type="button"
            onClick={() => selectTab("state-events")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest transition-all border ${
              activeTab === "state-events"
                ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                : "bg-white text-zinc-600 border-zinc-200 hover:border-sky-400 hover:text-sky-600"
            }`}
          >
            <BookOpen size={14} />
            State Level Events
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 md:py-12">
        {activeTab === "coordinators" ? (
          <div id="coordinators">
            {/* --- Section: Faculty --- */}
            <section className="mb-16 md:mb-32 flex flex-col items-center">
              <div className="text-center mb-12 md:mb-16 relative w-full">
                <h2 className="text-lg sm:text-2xl font-bold text-zinc-800 relative z-10 bg-white inline-block px-4 sm:px-6 uppercase tracking-wider sm:tracking-widest">
                  Faculty Coordinator
                </h2>
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-sky-200 -z-0"></div>
              </div>

              <div className="relative w-full max-w-[340px]">
                <div className="absolute inset-0 translate-x-3 translate-y-3 border border-sky-200 rounded-sm bg-white"></div>
                <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border border-sky-200 rounded-sm bg-white shadow-sm"></div>
                <div className="relative bg-white border border-sky-400 p-6 shadow-xl rounded-sm text-center">
                  <div className="aspect-square w-full mb-6 border border-sky-100 p-2 bg-zinc-50">
                    <div className="relative w-full h-full overflow-hidden bg-zinc-100">
                      <Image
                        src={FACULTY.image}
                        alt={FACULTY.name}
                        fill
                        sizes="340px"
                        priority
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-zinc-800 uppercase tracking-tight">{FACULTY.name}</h2>
                  <p className="text-sky-600 text-xs font-bold mt-2 uppercase tracking-widest">{FACULTY.role}</p>
                </div>
              </div>
            </section>

            {/* --- Student Sections --- */}
            <div className="space-y-20 md:space-y-40">
              <MemberGrid title="Student Coordinators 2020 - 2021" members={BATCH_2020_2021} />
              <MemberGrid title="Student Coordinators 2022 - 2023" members={BATCH_2022_2023} />
              <MemberGrid title="Student Coordinators 2024 - 2025" members={BATCH_2024_2025} />
              <MemberGrid title="Student Coordinators 2026 - 2027" members={BATCH_2026_2027} />
            </div>
          </div>
        ) : (
          <StateLevelEventsSection events={STATE_LEVEL_EVENTS} />
        )}
      </div>
    </div>
  );
}

// --- State Level Events Section (Photos + Event Blog) ---

function StateLevelEventsSection({ events }: { events: StateLevelEvent[] }) {
  const [lightboxPhoto, setLightboxPhoto] = useState<StateEventPhoto | null>(null);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  return (
    <section id="state-events" className="space-y-12 md:space-y-20">
      <div className="text-center mb-10 md:mb-16 relative w-full">
        <h2 className="text-lg sm:text-2xl font-bold text-zinc-800 relative z-10 bg-white inline-block px-4 sm:px-6 uppercase tracking-wider sm:tracking-widest">
          State Level Events
        </h2>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-sky-200 -z-0"></div>
        <p className="text-xs text-zinc-500 uppercase tracking-wider sm:tracking-widest mt-4 font-semibold">
          Event Photo Gallery &amp; Stories from Our Contingent
        </p>
      </div>

      <div className="space-y-14 md:space-y-20">
        {events.map((event) => (
          <article key={event.id} className="relative">
            {/* Stacked Paper Layers */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 border border-sky-100 rounded-sm bg-white pointer-events-none"></div>
            <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border border-sky-100 rounded-sm bg-white shadow-sm pointer-events-none"></div>

            {/* Main Event Card */}
            <div className="relative bg-white border border-sky-400 p-6 md:p-10 shadow-xl rounded-sm space-y-10">
              {/* Header & Metadata */}
              <div className="border-b border-zinc-100 pb-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-700 text-[10px] font-bold uppercase tracking-widest">
                    {event.category}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                    <Hash size={10} className="text-sky-400" />
                    {event.id}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight uppercase">
                  {event.title}
                </h3>

                <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-zinc-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} className="text-sky-500" />
                    {event.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} className="text-sky-500" />
                    {event.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen size={14} className="text-sky-500" />
                    By {event.author}
                  </span>
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed pt-1">
                  {event.summary}
                </p>
              </div>

              {/* Event Photos */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-700">
                  <Camera size={15} className="text-sky-600" />
                  Event Photos ({event.photos.length})
                </div>

                <div
                  className={`grid gap-6 ${
                    event.photos.length === 1
                      ? "grid-cols-1 max-w-3xl"
                      : event.photos.length === 2
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {event.photos.map((photo, idx) => (
                    <figure
                      key={idx}
                      className="group border border-sky-100 bg-zinc-50 p-2 rounded-sm cursor-pointer hover:border-sky-400 transition-colors"
                      onClick={() => setLightboxPhoto(photo)}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                        <img
                          src={photo.src}
                          alt={photo.caption || `${event.title} photo ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-sky-600 p-2.5 rounded-full shadow-lg">
                            <ZoomIn size={18} />
                          </span>
                        </div>
                      </div>
                      {photo.caption && (
                        <figcaption className="mt-2 px-1 text-[11px] font-medium text-zinc-500">
                          {photo.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>

              {/* Event Blog Write-up */}
              <div className="space-y-6 border-t border-zinc-100 pt-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-700">
                  <BookOpen size={15} className="text-sky-600" />
                  Event Blog
                </div>

                <div className="space-y-6 max-w-4xl">
                  {event.blog.map((section, idx) => (
                    <div key={idx} className="space-y-2">
                      {section.heading && (
                        <h4 className="text-base font-bold text-zinc-800 uppercase tracking-wide">
                          {section.heading}
                        </h4>
                      )}
                      <p className="text-sm md:text-base text-zinc-600 leading-relaxed text-left md:text-justify">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Photo Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90dvh] overflow-y-auto bg-white p-2.5 sm:p-3 rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-zinc-900/90 text-white flex items-center justify-center shadow-lg hover:bg-sky-600 transition-colors"
            >
              <X size={18} />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.caption}
              className="w-full max-h-[72dvh] object-contain bg-zinc-950"
            />
            {lightboxPhoto.caption && (
              <p className="mt-2 px-1 text-xs font-medium text-zinc-600">
                {lightboxPhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

// --- Reusable Grid Component ---

function MemberGrid({ title, members }: { title: string; members: Member[] }) {
  return (
    <section>
      {/* Title with the horizontal line crossing through it */}
      <div className="text-center mb-12 md:mb-20 relative">
        <h2 className="text-base sm:text-xl font-bold text-zinc-700 relative z-10 bg-white inline-block px-4 sm:px-6 uppercase tracking-wider sm:tracking-widest">
          {title}
        </h2>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-sky-100 -z-0"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 md:gap-y-24 gap-x-8 md:gap-x-12 px-2 sm:px-0">
        {members.map((member, idx) => (
          <div key={idx} className="relative group max-w-[300px] mx-auto w-full">
            
            {/* The "Stacked" Effect Frames */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 border border-sky-100 rounded-sm bg-white transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4"></div>
            <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border border-sky-100 rounded-sm bg-white shadow-sm transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2"></div>
            
            {/* Main Foreground Card */}
            <div className="relative bg-white border border-sky-400 p-4 shadow-lg rounded-sm text-center h-full flex flex-col items-center">
              
              {/* Image Frame */}
              <div className="w-full border border-sky-50 p-1.5 mb-4 bg-white">
                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100 flex items-center justify-center">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 90vw, 300px"
                      className="object-cover md:grayscale md:group-hover:grayscale-0 transition-all duration-500"
                    />
                  ) : (
                    <Users className="w-16 h-16 text-zinc-300" />
                  )}
                </div>
              </div>

              {/* Info Area */}
              <div className="mt-auto py-2">
                <h3 className="text-md font-bold text-zinc-800 tracking-tight group-hover:text-sky-600 transition-colors uppercase">
                  {member.name}
                </h3>
                <div className="mt-3 flex items-center justify-center gap-1.5 text-[9px] font-mono text-zinc-400">
                  <Hash size={10} className="text-sky-300" />
                  ID: {member.id}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}