import React from "react";
import { BiGlobe, BiHome, BiServer } from "react-icons/bi";

export default function Navigation() {
  return (
    <div className="text-sm space-y-2 rounded-lg p-4 text-primary border border-border shadow bg-background">
      <p>Navigation</p>
      <div className="flex items-center">
        <BiHome />
        <p>Website</p>
      </div>
      <div className="flex items-center">
        <BiGlobe />
        <p>Domain</p>
      </div>
      <div className="flex items-center">
        <BiServer />
        <p>Clude Server</p>
      </div>
    </div>
  );
}
