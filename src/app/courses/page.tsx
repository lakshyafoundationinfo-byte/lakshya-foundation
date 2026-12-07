import PageHeader from "@/components/PageHeader";
import CoursesClient from "@/components/CoursesClient";
import { courses } from "@/data/siteData";

export const metadata = {
  title: "Our Courses | Lakshya Foundation",
  description: "Explore skill development and vocational training courses offered by Lakshya Foundation.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        title="Our Courses"
        subtitle="Industry-relevant GSDM skill development programs — Residential (Long Term) & Non-Residential (Short Term)."
      />
      <CoursesClient courses={courses} />
    </>
  );
}
