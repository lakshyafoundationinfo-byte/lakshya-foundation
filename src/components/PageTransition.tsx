"use client";

import { usePathname } from "next/navigation";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="animate-page-enter">
      <style>{`
        @keyframes pageEnter {
          from {
            transform: translateX(18px);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-page-enter {
          animation: pageEnter 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>
      {children}
    </div>
  );
}
