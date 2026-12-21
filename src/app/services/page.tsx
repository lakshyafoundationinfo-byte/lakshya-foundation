import PageHeader from "@/components/PageHeader";
import ServicesClient from "@/components/ServicesClient";
import { servicesList } from "@/data/siteData";

export const metadata = {
  title: "Our Services | Lakshya Foundation",
  description:
    "Skill development services, vocational training, career counseling, and placement support by Lakshya Foundation.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Skill Development Services"
        subtitle="Comprehensive training and career support programs designed for youth empowerment."
      />

      <ServicesClient servicesList={servicesList} />
    </>
  );
}
