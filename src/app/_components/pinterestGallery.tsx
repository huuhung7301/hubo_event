"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { galleryItems } from "./galleryData";

export default function PinterestGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(25);

  const categories = useMemo(() => {
    const uniqueCategories = new Set<string>();

    galleryItems.forEach((item) => {
      item.categories.forEach((category) => uniqueCategories.add(category));
    });

    return ["All", ...Array.from(uniqueCategories).sort()];
  }, []);

  const filteredItems = useMemo(() => {
    const matchingItems =
      activeCategory === "All"
        ? galleryItems
        : galleryItems.filter((item) =>
            item.categories.includes(activeCategory),
          );

    return [...matchingItems].sort(
      (a, b) => b.importance - a.importance || a.id - b.id,
    );
  }, [activeCategory]);

  const visibleItems = filteredItems.slice(0, visibleCount);

  return (
    <section id="gallery" className="w-full bg-[#f7f5f2] px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b59d83]">
            Inspiration
          </p>
          <h2 className="font-serif text-3xl font-light tracking-wide text-gray-900 sm:text-4xl md:text-5xl">
            Our latest celebrations
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-600 sm:text-base">
            Discover beautifully styled moments and find the look for your next event.
          </p>
        </div>

        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:justify-center md:overflow-visible">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(25);
                }}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full border px-5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "border-gray-900 bg-gray-900 text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:border-gray-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {visibleItems.length > 0 ? (
          <div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4 xl:columns-5">
            {visibleItems.map((item) => (
              <Link
                href={`/gallery/${item.id}`}
                key={item.id}
                className="group relative mb-3 block break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-sm sm:mb-4"
              >
                <div
                  className="relative"
                  style={{
                    aspectRatio: `${item.imageWidth} / ${item.imageHeight}`,
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <div className="absolute right-0 bottom-0 left-0 p-4 text-left text-white sm:p-5">
                    <p className="truncate text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-white/75">
                      {item.categories.join(" · ")}
                    </p>
                    <h3 className="mt-1 text-base font-semibold sm:text-lg">{item.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-gray-500">No images match this category.</p>
        )}

        {visibleCount < filteredItems.length && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 25)}
              className="rounded-full border border-gray-300 bg-white px-7 py-3 text-sm font-semibold text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
