"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="mediumLargeSizeMediumTitles"
        background="noise"
        cardStyle="inset"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Catalog",
          id: "catalog",
        },
        {
          name: "Community",
          id: "testimonials",
        },
        {
          name: "Support",
          id: "faq",
        },
      ]}
      brandName="Aurora App Works"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "glowing-orb",
      }}
      title="Redefining Mobile Gaming"
      description="Discover a curated universe of immersive games and high-performance apps built for your device."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/face-recognition-personal-identification-collage_23-2150165593.jpg",
          imageAlt: "Hero 1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-3d-video-game-controller_23-2151005757.jpg",
          imageAlt: "Hero 2",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cyberpunk-urban-scenery_23-2150712488.jpg",
          imageAlt: "Hero 3",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-view-yellow-emoji_23-2150473712.jpg",
          imageAlt: "Hero 4",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/black-teen-smiling-girl-headset-playing-video-games-video-game-club_1268-25918.jpg",
          imageAlt: "Hero 5",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-background-with-connecting-lines-dots_1048-12214.jpg",
          imageAlt: "Hero 6",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vivid-abstract-psychedelic-octagon-corridor-pattern-background-with-blue-purple-colors_181624-32831.jpg",
          imageAlt: "Hero 6",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/scared-young-man-vr-3d-glasses-dark-background-with-red-blue-lighting_8353-8030.jpg",
          imageAlt: "Hero 5",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/realistic-phone-studio-social-media-concept_23-2151459567.jpg",
          imageAlt: "Hero 4",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/illuminated-cityscape-shanghai_1359-799.jpg",
          imageAlt: "Hero 3",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-3d-video-game-controller_23-2151005821.jpg",
          imageAlt: "Hero 2",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-hand-interacting-with-digital-neural-network_23-2152029072.jpg",
          imageAlt: "Hero 1",
        },
      ]}
      buttons={[
        {
          text: "Explore Store",
          href: "#catalog",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-man-is-excited-while-wearing-vr-glasses-gray-background_1268-21102.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/person-using-futuristic-virtual-reality-headset-video-games_23-2151133271.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-virtual-reality-glasses-smart-technology_53876-97055.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-tech-futuristic-gaming-virtual-reality-headset_23-2151133202.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/female-with-vr-glasses-having-fun-isolated-grey-background_613910-9911.jpg",
          alt: "User 5",
        },
      ]}
      avatarText="Trusted by 5M+ gamers globally"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/high-angle-measuring-tools-desk_23-2150440915.jpg",
          alt: "Nebula Studios",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/beautiful-asian-woman-entrepreneur-with-digital-tablet-working-business-project-leading-meeting_1258-169448.jpg",
          alt: "Vertex Games",
        },
        {
          type: "image",
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=r8i1eu",
          alt: "Coreshift",
        },
        {
          type: "image",
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8xe7ol",
          alt: "DataWave",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/happy-man-woman-gesturing-while-holding-empty-orange-speech-bubble_23-2147842188.jpg",
          alt: "Nexus Labs",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Crafted for the Future of Mobile",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/successful-hacker-celebrating-phishing-achievement-pc-feeling-happy-about-stealing-passwords-night-skilled-spy-enjoying-cyberattack-success-with-malware-break-firewall_482257-66409.jpg",
          alt: "Studio",
        },
      ]}
      buttons={[
        {
          text: "Our Vision",
        },
      ]}
    />
  </div>

  <div id="catalog" data-section="catalog">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Nebula Strider",
          price: "Free",
          imageSrc: "http://img.b2bpic.net/free-photo/view-spaceship-from-future_23-2150675457.jpg",
        },
        {
          id: "2",
          name: "Weather Pulse",
          price: "$2.99",
          imageSrc: "http://img.b2bpic.net/free-photo/upside-down-plastic-cup-plate_23-2148799785.jpg",
        },
        {
          id: "3",
          name: "Cyber Knight",
          price: "$9.99",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-wood-logs_23-2151340258.jpg",
        },
        {
          id: "4",
          name: "Block Genesis",
          price: "Free",
          imageSrc: "http://img.b2bpic.net/free-photo/view-3d-zodiac-astrology-sign_23-2150473526.jpg",
        },
        {
          id: "5",
          name: "Chronos RPG",
          price: "$19.99",
          imageSrc: "http://img.b2bpic.net/free-photo/fantasy-style-fire_23-2151099753.jpg",
        },
        {
          id: "6",
          name: "Velocity Racer",
          price: "Free",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-man-playing-mobile-games_23-2148234803.jpg",
        },
      ]}
      title="Top Tier Selections"
      description="Our hand-picked library of premium games and essential apps."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact"
      tag="Trusted Metrics"
      metrics={[
        {
          id: "m1",
          value: "1M+",
          description: "Global Downloads",
        },
        {
          id: "m2",
          value: "4.9",
          description: "Avg Rating",
        },
        {
          id: "m3",
          value: "200+",
          description: "Games Library",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Alex Rivera",
          role: "Pro Gamer",
          company: "Aurora User",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/surprised-attractive-business-man-using-tablet_1262-5869.jpg",
        },
        {
          id: "2",
          name: "Mia Chen",
          role: "UI Designer",
          company: "Aurora User",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-famous-influencer-filming-review-phone-with-green-screen-creative-content-creator_482257-24914.jpg",
        },
        {
          id: "3",
          name: "John Doe",
          role: "Casual User",
          company: "Aurora User",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-happy-person-american-businessman_1303-2143.jpg",
        },
        {
          id: "4",
          name: "Sarah Lee",
          role: "Content Creator",
          company: "Aurora User",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-asmr-artist-uses-quality-mic-studio-anti-stress-video_482257-124195.jpg",
        },
        {
          id: "5",
          name: "David Kim",
          role: "App Enthusiast",
          company: "Aurora User",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/player-participating-esports-competition-livestream-feeling-stressed_482257-103571.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "98%",
          label: "Retention Rate",
        },
        {
          value: "5M+",
          label: "Active Users",
        },
        {
          value: "150+",
          label: "Countries",
        },
      ]}
      title="Community Voices"
      description="Join millions of happy users who trust Aurora App Works."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Nebula Studios",
        "Vertex Games",
        "Coreshift",
        "DataWave",
        "Nexus Labs",
      ]}
      title="Industry Partners"
      description="Collaborating with leading studios and developers worldwide."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "How do I download games?",
          content: "Simply click the download button on any product page.",
        },
        {
          id: "2",
          title: "Are these apps safe?",
          content: "Yes, every app is vetted for security and performance.",
        },
        {
          id: "3",
          title: "Can I suggest an app?",
          content: "We love feedback! Use our contact page to let us know.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/paper-craft-art-app-media-icons_53876-90761.jpg"
      title="Frequently Asked Questions"
      description="Have questions about our store or services? Find answers here."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "glowing-orb",
      }}
      text="Get in touch with us for partnerships and support."
      buttons={[
        {
          text: "Email Us",
          href: "mailto:support@auroraappworks.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Store",
          items: [
            {
              label: "Catalog",
              href: "#catalog",
            },
            {
              label: "New Releases",
              href: "#catalog",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Support",
              href: "#faq",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Aurora App Works"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
