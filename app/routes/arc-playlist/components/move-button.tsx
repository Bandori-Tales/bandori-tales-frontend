import { ChevronUp } from 'lucide-react';
import type { RefObject } from 'react';

import { Button } from '@/components/ui/button';

export function MoveToTopButton({ ref }: { ref: RefObject<HTMLDivElement | null> }) {
  const handleClick = () => {
    ref.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="fixed right-3 bottom-8 z-20 flex items-center justify-center">
      <Button
        type="button"
        variant="secondary"
        size="icon"
        className="rounded-full drop-shadow-black/20 drop-shadow-sm"
        onClick={handleClick}
      >
        <ChevronUp className="stroke-3 text-red-600 transition-all [&_svg]:size-6 lg:[&_svg]:size-5" />
      </Button>
    </div>
  );
}
