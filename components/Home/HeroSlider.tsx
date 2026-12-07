"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { school } from "@/data/school";

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  useEffect(() => { const timer = setInterval(() => setActive((v) => (v + 1) % school.heroImages.length), 5500); return () => clearInterval(timer); }, []);
  const change = (direction: number) => setActive((v) => (v + direction + school.heroImages.length) % school.heroImages.length);
  return <section className="hero-slider">
    {school.heroImages.map((src, i) => <div key={src} className={`hero-slide ${i === active ? "active" : ""}`} style={{ backgroundImage: `linear-gradient(90deg,rgba(8,29,54,.86),rgba(8,29,54,.25)),url("${src}")` }} />)}
    <div className="container hero-content"><span className="eyebrow">WELCOME TO {school.shortName}</span><h1>Where Young Minds<br/><em>Grow & Shine</em></h1><p>{school.description}</p><div className="hero-actions"><Link href="/admission/enquiry" className="btn btn-gold">Start Admission</Link><Link href="/about" className="btn btn-outline">Explore Our School</Link></div></div>
    <button className="hero-arrow prev" aria-label="Previous slide" onClick={() => change(-1)}><ChevronLeft/></button><button className="hero-arrow next" aria-label="Next slide" onClick={() => change(1)}><ChevronRight/></button>
    <div className="hero-dots">{school.heroImages.map((_,i)=><button key={i} aria-label={`Go to slide ${i+1}`} className={i===active?"selected":""} onClick={()=>setActive(i)}/>)}</div>
  </section>;
}
