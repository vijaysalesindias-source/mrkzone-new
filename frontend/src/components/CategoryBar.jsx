```jsx
import React from 'react';
import { Menu } from 'lucide-react';

export default function CategoryBar({ onNavigate, onOpenCategoryDrawer }) {
  const categoryLinks = [
    { label: 'Mobiles', slug: 'smartphones', icon: '📱' },
    { label: 'Prime', icon: '👑' },
    { label: 'Electronics', slug: 'electronics', icon: '💻' },
    { label: "Men's Shoes", slug: 'mens-shoes', icon: '👟' },
    { label: "Kids' Shoes", slug: 'kids-shoes', icon: '👟' },
    { label: "Men's Clothing", slug: 'mens-clothing', icon: '👕' },
    { label: 'Goggles', slug: 'goggles', icon: '🕶️' },
    { label: 'Luxury Watches', slug: 'luxury-watches', icon: '⌚' },
    { label: 'Makeup', slug: 'makeup', icon: '💄' },
    { label: 'New Releases', icon: '✨' },
  ];

  return (
    <nav className="bg-[#232f3e] text-white border-t border-slate-700 overflow-x-auto no-scrollbar">
      <div className="max-w-[1500px] mx-auto px-4 flex items-center h-[50px] gap-3 whitespace-nowrap">
        <button
          type="button"
          onClick={onOpenCategoryDrawer}
          aria-label="Open all categories"
          className="flex items-center gap-2 px-2 py-2 font-bold rounded hover:ring-1 hover:ring-white shrink-0"
        >
          <Menu className="w-6 h-6" />
          <span>All</span>
        </button>

        {categoryLinks.map((item) => {
          const className =
            "flex items-center gap-2 px-2 py-2 rounded hover:ring-1 hover:ring-white transition whitespace-nowrap text-white shrink-0";

          const content = (
            <>
              <span className="text-xl leading-none shrink-0">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </>
          );

          return item.slug ? (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                onNavigate('listing', { categorySlug: item.slug })
              }
              className={className}
            >
              {content}
            </button>
          ) : (
            <span
              key={item.label}
              aria-disabled="true"
              className={className + " cursor-default"}
            >
              {content}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
```