import { galleryItems } from "@/data/gallery";
export default function GalleryGrid(){return <div className="gallery-grid">{galleryItems.map((item)=><article className="gallery-tile" key={item.title}><img src={item.image} alt={item.title}/><span>{item.title} · {item.category}</span></article>)}</div>}
