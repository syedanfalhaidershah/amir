import Image from "next/image";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My project</h2>
      <Image
        src="/anfal.jpg"
        alt="Home Banner"
        width={400}
        height={400}
        className="rounded-lg shadow-lg"
      />
      <p className="mt-4 text-lg text-gray-700">
        This is a simple Next.js 15 + Tailwind CSS website.
      </p>
    </div>
  );
};

export default HomePage;
