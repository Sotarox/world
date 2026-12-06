'use client';

import { useSidebar } from '@/components/custom/sidebar';
import { PageBackground } from '@/components/world/page-background';
import { useEffect } from 'react';

function AuthorPage() {
  const { state, stateMobile, toggleSidebar } = useSidebar();

  useEffect(() => {
    if (stateMobile === 'expanded' || state === 'expanded') {
      toggleSidebar();
    }
  }, []);

  return (
    <PageBackground>
      <div className='mx-auto flex w-full max-w-5xl flex-col gap-10 p-4 animate-zoom-in'>
        <h1 className='self-start'>Hello</h1>

        <section className='flex w-full flex-col'>
          <div className='grid grid-cols-1 items-start gap-3 sm:gap-1 md:grid-cols-[minmax(0,1fr)_auto] md:items-center'>
            <div>
              <h2 className='font-bold text-gradient'>Github login success</h2>
              <p className='text-lg leading-relaxed text-gray-700 dark:text-gray-200'>
                {`Github login success :D.
                `}
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageBackground>
  );
}

export default AuthorPage;
