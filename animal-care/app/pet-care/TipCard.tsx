"use client";

import Image from "next/image";
import { Tip } from "@/data/tips";

type Props = {
  tip: Tip;
  onReadMore: () => void;
};

export default function TipCard({ tip, onReadMore }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="relative w-full h-40">
        <Image
          src={tip.image}
          alt={tip.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
          priority={false}
        />
      </div>
      <div className="p-4">
        <h2 className="text-xl font-semibold">{tip.title}</h2>
        <p className="text-gray-600 mt-2">{tip.description}</p>
        <button
          onClick={onReadMore}
          className="mt-4 text-sm text-blue-600 hover:underline"
        >
          Read More
        </button>
      </div>
    </div>
  );
}
