"use client";
import { useEffect, useState } from "react";

export default function Enter({ name }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className={`enter${open ? " enter-done" : ""}`} aria-hidden={open}>
      <p className="enter-name">{name}</p>
      <button type="button" onClick={() => setOpen(true)} tabIndex={open ? -1 : 0}>
        Tap to enter
      </button>
    </div>
  );
}
