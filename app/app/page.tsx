"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("./components/Map"), { ssr: false });

function HomeContent() {
  return (
    <div className="flex flex-col flex-1">
      <div className="relative flex-1">
        <div className="absolute inset-0">
          <Map />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return <HomeContent />;
}
