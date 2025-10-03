"use client";

import { Bell } from "lucide-react";

export default function NotificationButton() {
  return (
    <button className="border rounded-xl w-10 h-10 flex items-center justify-center">
      <Bell size={20} />
    </button>
  );
}
