"use client";

import { FiPrinter } from "react-icons/fi";

export default function PrintCvButton({ label }: { label: string }) {
  return (
    <button type="button" className="cv-control" onClick={() => window.print()}>
      <FiPrinter aria-hidden="true" /> {label}
    </button>
  );
}
