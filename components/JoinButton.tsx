"use client";

import { useState } from "react";

export default function JoinButton() {
  const [joined, setJoined] = useState(false);

  return (
    <button
      onClick={() => setJoined(!joined)}
      className="border px-4 py-2 rounded-md"
    >
      {joined ? "Joined" : "Join"}
    </button>
  );
}