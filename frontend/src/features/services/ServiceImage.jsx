import { useState } from "react";
import { categories } from "./categories";

// Shows the service photo when the data has one; otherwise a branded illustration with the
// category icon (so the page never has a broken or empty image).
export default function ServiceImage({ image, name, category }) {
  const [failed, setFailed] = useState(false);
  const icon = categories.find((c) => c.name === category)?.icon;

  if (image && !failed) {
    return (
      <img
        src={image}
        alt={name}
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${category ?? "Service"} illustration`}
      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-50 to-white"
    >
      {icon && (
        <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-line bg-white text-brand-600 shadow-sm [&>svg]:h-10 [&>svg]:w-10">
          {icon}
        </span>
      )}
      {category && <span className="text-sm font-semibold text-brand-600">{category}</span>}
    </div>
  );
}