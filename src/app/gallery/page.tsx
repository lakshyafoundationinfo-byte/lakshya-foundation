import PageHeader from "@/components/PageHeader";
import { galleryPhotos } from "@/data/siteData";

export const metadata = {
  title: "Gallery | Lakshya Foundation",
  description: "Photo gallery of Lakshya Foundation training sessions, workshops, and events.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="Photo Gallery"
        subtitle="Highlights from our training centers, workshops, and student activities."
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {galleryPhotos.map((photo) => (
            <div
              key={photo.id}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800"
            >
              <div className="h-52 w-full overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-navy-800 dark:text-white">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
