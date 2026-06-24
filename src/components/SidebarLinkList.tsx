import Link from "next/link";

export default function SidebarLinkList({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string; count: number }[];
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
          {title}
        </h3>
      </div>
      <ul className="divide-y divide-slate-100">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="flex items-center justify-between gap-3 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-brand/5 hover:text-brand"
            >
              <span>{item.label}</span>
              <span className="text-xs text-slate-400">{item.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
