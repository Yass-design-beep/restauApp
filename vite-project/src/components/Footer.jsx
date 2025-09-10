import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-center text-gray-500 text-sm p-4">
      © {new Date().getFullYear()} RestoApp – Tous droits réservés.
    </footer>
  );
}
