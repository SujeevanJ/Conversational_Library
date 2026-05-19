"use client";

import React from "react";
import { ConversationLibraryView } from "../modules/m02-conversation-intelligence";

export default function PlatformDashboard() {
  return (
    <div className="relative w-screen h-screen bg-[#070913] text-slate-100 overflow-hidden font-sans">
      <div className="cyber-grid" />
      <div className="w-full h-full overflow-y-auto">
        <ConversationLibraryView />
      </div>
    </div>
  );
}
