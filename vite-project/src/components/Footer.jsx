import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600 text-center py-4 mt-auto border-t">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} RestoApp. Tous droits réservés.
      </p>
    </footer>
  );
}
