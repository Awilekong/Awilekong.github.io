"use client";

import { FaPrint } from "react-icons/fa6";

export default function PrintCvButton({ label }: { label: string }) {
  return (
    <button type="button" className="cv-control" onClick={() => window.print()}>
      <FaPrint aria-hidden="true" /> {label}
    </button>
  );
}
