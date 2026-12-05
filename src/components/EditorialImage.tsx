import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClass} ${className} relative flex flex-col items-center justify-center bg-[#EDE9E0] border border-[#263F35]/15 p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="h-7 w-7 text-[#263F35]/60 mb-3" strokeWidth={1.5} />
        <p className="font-serif text-sm text-[#263F35] max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} overflow-hidden bg-[#EDE9E0] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out"
      />
    </div>
  );
}
