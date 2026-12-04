import { useRef } from 'react';
import { Outlet, useLocation } from 'react-router';

import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

import type { IStoryArcType } from '@/schemas/models/story-arc';

import { MoveToTopButton } from './components/move-button';
import { ArcPlaylistTitle } from './contents/page-title';

export function clientLoader() {}

export function ArcPlaylistPageLayout() {
  const { pathname } = useLocation();
  const isMobile = useIsMobile({ isTablet: true });

  const storyArcType: IStoryArcType = pathname.includes('playlist') ? 'PLAYLIST' : 'ARC';

  const edgeRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className={cn(
        'flex h-full min-h-screen w-full flex-col items-center bg-linear-to-t from-rose-100 to-background px-3 pb-5 sm:px-5 dark:from-[#1E0009]',
        isMobile ? 'px-4 pt-3' : 'px-6 pt-20'
      )}
      ref={edgeRef}
    >
      <MoveToTopButton ref={edgeRef} />

      <div className="flex w-full">
        <ArcPlaylistTitle type={storyArcType} />
      </div>

      <div>
        <Outlet />
      </div>
    </div>
  );
}
