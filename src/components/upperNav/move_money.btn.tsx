"use client";

import { ChevronDown } from "lucide-react";

export default function MoveMoneyButton() {
  return (
    <button className="border rounded-xl px-3 py-2 flex items-center justify-between">
      <p className="text-[#5BB495] mr-2">Move Money</p>
      <ChevronDown size={15} />
    </button>
  );
}
