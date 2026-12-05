import React from 'react';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  eyebrow,
  title,
  subtitle,
}) => {
  return (
    <section className="relative bg-brand-red text-white pt-7 pb-11 lg:pt-8 lg:pb-13 overflow-hidden">
      <div className="site-container relative z-10">
        <p className="eyebrow-label text-brand-yellow mb-1">{eyebrow}</p>
        <h1 className="font-heading text-[34px] lg:text-[42px] leading-[1.04]">
          {title}
        </h1>
        <p className="text-[14px] text-white/90 max-w-[580px] mt-1.5 leading-[1.6]">
          {subtitle}
        </p>
      </div>

      {/* Wavy bottom edge */}
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-[22px] lg:h-[28px] text-brand-bg"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,32 C240,64 480,0 720,32 C960,64 1200,0 1440,32 L1440,60 L0,60 Z"
        />
      </svg>
    </section>
  );
};
