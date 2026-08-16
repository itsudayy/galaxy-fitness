import { useState } from "react";
import { ImageOff } from "lucide-react";

// Renders <img>, but swaps to a placeholder instead of a browser's broken-image
// icon if the URL is missing, invalid, or fails to load (dead link, hotlink
// protection, 404, etc.) — keeps cards visually intact either way.
export default function ImageWithFallback({ src, alt, className = "", iconSize = 24 }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-surface-2 text-text-muted ${className}`}>
        <ImageOff size={iconSize} />
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}
