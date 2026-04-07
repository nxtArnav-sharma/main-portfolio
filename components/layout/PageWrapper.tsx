import React from "react";

interface PageWrapperProps {
  children: React.ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow pt-[100px] pb-spacing-xl md:pb-spacing-2xl">
        {children}
      </main>
    </div>
  );
}
