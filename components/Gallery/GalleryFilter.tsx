"use client";
import { useState } from "react";
import { galleryItems } from "@/data/gallery";
export default function GalleryFilter(){
  const [category,setCategory]=useState("All");
  const categories=["All",...Array.from(new Set(galleryItems.map(x=>x.category)))];
  const items=category==="All"?galleryItems:galleryItems.filter(x=>x.category===category);
  return <><div className="filter-row">{categories.map(x=><button key={x} className={category===x?"active":""} onClick={()=>setCategory(x)}>{x}</button>)}</div><div className="gallery-grid">{items.map(x=><article className="gallery-tile" key={x.title}><img src={x.image} alt={x.title}/><span>{x.title}</span></article>)}</div></>;
}
