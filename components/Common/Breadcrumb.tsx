import Link from "next/link";
export default function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return <div className="breadcrumbs">{items.map((item, i) => <span key={`${item.label}-${i}`}>{i > 0 && " / "}{item.href ? <Link href={item.href}>{item.label}</Link> : item.label}</span>)}</div>;
}
