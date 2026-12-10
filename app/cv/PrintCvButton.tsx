"use client";

import { FaPrint } from "react-icons/fa6";

export default function PrintCvButton() {
  return (
    <button type="button" className="cv-print" onClick={() => window.print()}>
      <FaPrint aria-hidden="true" /> Print / Save PDF
    </button>
  );
}
