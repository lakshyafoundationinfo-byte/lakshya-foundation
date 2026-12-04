"use client";

import Link from "next/link";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { courses, siteSettings } from "@/data/siteData";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState(courses[0]?.title ?? "");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !/^[0-9]{10}$/.test(mobile)) {
      setError("Please enter your full name and a valid 10-digit mobile number.");
      return;
    }

    setSubmitted(true);
    setName("");
    setMobile("");
    setEmail("");
    setMessage("");
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Reach out to Lakshya Foundation for official information, training center details, and support."
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
          {/* Official Contact Information */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-navy-800">
            <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Head Office
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold text-navy-800 dark:text-white">
              Official Contact Information
            </h2>
            <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <p>
                <strong className="text-navy-800 dark:text-white">Address:</strong>{" "}
                {siteSettings.address}
              </p>
              <p>
                <strong className="text-navy-800 dark:text-white">Phone:</strong>{" "}
                {siteSettings.phone}
              </p>
              <p>
                <strong className="text-navy-800 dark:text-white">Email:</strong>{" "}
                {siteSettings.email}
              </p>
              <p>
                <strong className="text-navy-800 dark:text-white">Office Hours:</strong>{" "}
                {siteSettings.officeHours}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-slate-700">
              <Link
                href="/courses"
                className="rounded-md bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Explore Courses
              </Link>
              <Link
                href="/centers"
                className="rounded-md border border-navy-800 px-5 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-navy-800 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-navy-900"
              >
                View Training Centers
              </Link>
            </div>
          </div>

          {/* Student Enquiry Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-navy-800">
            <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Student Enquiry
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold text-navy-800 dark:text-white">
              Submit an Online Enquiry
            </h2>

            {submitted && (
              <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-200">
                Thank you! Your enquiry has been recorded. Our counseling team will contact you shortly.
              </div>
            )}

            {error && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-orange-500 dark:border-slate-600 dark:bg-navy-900 dark:text-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    10-Digit Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) =>
                      setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    placeholder="9876543210"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-orange-500 dark:border-slate-600 dark:bg-navy-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-orange-500 dark:border-slate-600 dark:bg-navy-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Interested Course
                </label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-orange-500 dark:border-slate-600 dark:bg-navy-900 dark:text-white"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Any questions about batch timings or centers?"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-orange-500 dark:border-slate-600 dark:bg-navy-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
              >
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
