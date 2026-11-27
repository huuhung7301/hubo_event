"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import { galleryItems } from "~/app/_components/galleryData";

export default function GalleryDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const currentItem = galleryItems.find((item) => item.id === id);

  if (!currentItem) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5f2] px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Image not found</h1>
          <Link href="/#gallery" className="mt-4 inline-block text-sm font-semibold underline">
            Return to gallery
          </Link>
        </div>
      </main>
    );
  }

  const relatedItems = galleryItems
    .filter((item) => item.id !== currentItem.id)
    .map((item) => {
      const sharedCategories = item.categories.filter((category) =>
        currentItem.categories.includes(category),
      ).length;

      return { item, sharedCategories };
    })
    .sort((a, b) =>
      b.sharedCategories - a.sharedCategories ||
      b.item.importance - a.item.importance ||
      a.item.id - b.item.id,
    )
    .map(({ item }) => item);

  return (
    <main className="min-h-screen bg-[#f7f5f2] px-4 py-6 sm:px-6 md:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5">
          <Link
            href="/#gallery"
            className="inline-flex rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-900 transition hover:border-gray-900"
          >
            ← Back to gallery
          </Link>
        </div>

        <section className="overflow-hidden rounded-[2rem] bg-white shadow-xl">
          <div className="grid md:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
            <div
              className="relative min-h-[360px] bg-gray-100 md:min-h-[620px]"
              style={{
                aspectRatio: `${currentItem.imageWidth} / ${currentItem.imageHeight}`,
              }}
            >
              <Image
                src={currentItem.image}
                alt={currentItem.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:p-10">
              <div>
                <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
                  {currentItem.title}
                </h1>
                <div className="mt-5 flex flex-wrap gap-2">
                  {currentItem.categories.map((category) => (
                    <Link
                      href="/#gallery"
                      key={category}
                      className="rounded-full bg-[#f3eee8] px-3 py-1.5 text-xs font-semibold text-gray-700"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href={`/contact?item=${encodeURIComponent(currentItem.title)}`}
                className="mt-10 rounded-full bg-gray-900 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#b59d83]"
              >
                Plan a similar event
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b59d83]">
              More inspiration
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              Related images
            </h2>
          </div>

          <div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4 xl:columns-5">
            {relatedItems.map((item) => (
              <Link
                href={`/gallery/${item.id}`}
                key={item.id}
                className="group mb-3 block break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-sm sm:mb-4"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute right-0 bottom-0 left-0 p-4 text-left text-white">
                    <p className="truncate text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-white/75">
                      {item.categories.join(" · ")}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold sm:text-base">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
