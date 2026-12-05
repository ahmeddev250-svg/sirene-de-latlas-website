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
    <section className="relative bg-brand-red text-white pt-14 pb-20 lg:pt-20 lg:pb-24 overflow-hidden">
      <div className="site-container relative z-10">
        <p className="eyebrow-label text-brand-yellow mb-2">{eyebrow}</p>
        <h1 className="font-heading text-[46px] lg:text-[62px] leading-[1.04]">
          {title}
        </h1>
        <p className="text-[15px] text-white/90 max-w-[580px] mt-3 leading-[1.8]">
          {subtitle}
        </p>
      </div>

      {/* Wavy bottom edge */}
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-[34px] lg:h-[48px] text-brand-bg"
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
