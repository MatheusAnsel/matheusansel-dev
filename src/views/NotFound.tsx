'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { useContent } from '@/hooks/useContent';

const NotFound = () => {
  const { notFound } = useContent().uiText;
  return (
  <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-6">
    <Reveal className="max-w-2xl w-full text-center space-y-8">
      <h1 className="text-[120px] md:text-[180px] font-extralight tracking-wider leading-none text-foreground/10">404</h1>
      <div className="space-y-4 -mt-8">
        <h2 className="text-3xl md:text-5xl font-light tracking-wide">{notFound.title}</h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md mx-auto">
          {notFound.text}
        </p>
      </div>
      <Link
        href="/"
        className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-white/85 transition min-h-12"
      >
        <ArrowLeft aria-hidden className="size-5 transition-transform group-hover:-translate-x-1" />
        {notFound.back}
      </Link>
    </Reveal>
  </div>
  );
};

export default NotFound;
