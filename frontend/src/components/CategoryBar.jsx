import React from 'react';
import { Menu } from 'lucide-react';

export default function CategoryBar({ onNavigate, onOpenCategoryDrawer }) {
  const categoryLinks = [
    { label: 'Mobiles', slug: 'smartphones' },
    { label: 'Prime' },
    { label: 'Electronics', slug: 'electronics' },
    { label: "Men's Shoes", slug: 'mens-shoes' },
    { label: "Kids' Shoes", slug: 'kids-shoes' },
    { label: "Men's Clothing", slug: 'mens-clothing' },
    { label: 'Goggles', slug: 'goggles' },
    { label: 'Luxury Watches', slug: 'luxury-watches' },
    { label: 'Makeup', slug: 'makeup' },
    { label: 'New Releases' },
  ];

  return (
    <nav className="bg-[#232f3e] text-white text-xs font-normal border-t border-slate-700 overflow-x-auto no-scrollbar">
      <div className="max-w-[1500px] mx-auto px-4 flex items-center justify-between h-[39px] gap-2 shrink-0">
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCategoryDrawer}
            aria-label="Open all categories"
            className="flex items-center gap-1 px-2 py-1 font-bold rounded hover:ring-1 hover:ring-white whitespace-nowrap"
          >
            <Menu className="w-4 h-4" />
            <span>All</span>
          </button>

          {categoryLinks.map((item) =>
            item.slug ? (
              <button
                key={item.label}
                type="button"
                onClick={() =>
                  onNavigate('listing', { categorySlug: item.slug })
                }
                className="px-2 py-1 rounded hover:ring-1 hover:ring-white transition whitespace-nowrap text-white"
              >
                {item.label}
              </button>
            ) : (
              <span
                key={item.label}
                aria-disabled="true"
                className="px-2 py-1 whitespace-nowrap text-white/90 cursor-default"
              >
                {item.label}
              </span>
            )
          )}
        </div>

      </div>
    </nav>
  );
}
