import Image from "next/image";

interface TestimonialCardProps {
  name: string;
  feedback: string;
  img: string;
}

export default function TestimonialCard({
  name,
  feedback,
  img,
}: TestimonialCardProps) {
  // Fallback to a default avatar if no img is provided
  const imageSrc = img
    ? `/testimonial/${img}`
    : "/testimonial/default-avatar.jpg";

  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-sm mx-auto">
      <div className="relative w-16 h-16 mx-auto mb-4">
        <Image
          src={imageSrc}
          alt={name}
          fill
          sizes="64px"
          className="rounded-full object-cover"
        />
      </div>
      <p className="text-gray-600 italic mb-3">“{feedback}”</p>
      <h4 className="font-semibold text-green-700">{name}</h4>
    </div>
  );
}
