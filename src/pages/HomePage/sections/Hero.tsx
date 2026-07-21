// Created by add_section_from_catalog (HeroBillboardTiltedCarousel).

import React from 'react';
import HeroBillboardTiltedCarousel from '@/components/sections/hero/HeroBillboardTiltedCarousel';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <HeroBillboardTiltedCarousel
        textAnimation="slide-up"
        title="Engineering Excellence for Critical Operations"
        secondaryButton={{"href":"tel:+6500000000","text":"24/7 Support"}}
        tag="Engineering Excellence"
        primaryButton={{"href":"#services","text":"Explore Our Services"}}
        description="BJS delivers 24/7 utility systems, equipment maintenance, and instrumentation support for pharmaceutical, semiconductor, and industrial facilities. Maximize reliability, ensure compliance, minimize downtime."
        items={[{"imageSrc":"http://img.b2bpic.net/free-photo/photovoltaics-factory-expert-inspecting-solar-plant-machinery-pc_482257-120518.jpg"},{"imageSrc":"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80"},{"imageSrc":"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80"},{"imageSrc":"https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80"},{"imageSrc":"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80"}]}
      />
    </div>
  );
}
