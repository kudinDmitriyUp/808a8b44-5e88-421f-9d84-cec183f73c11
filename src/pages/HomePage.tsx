import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroSplitMediaGrid from '@/components/sections/hero/HeroSplitMediaGrid';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';
import PricingSimpleCards from '@/components/sections/pricing/PricingSimpleCards';
import SocialProofMarquee from '@/components/sections/social-proof/SocialProofMarquee';
import TestimonialQuoteCards from '@/components/sections/testimonial/TestimonialQuoteCards';
import { Award, Building2, Coffee, Star } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitMediaGrid
      tag="Welcome to Elysian"
      title="Experience Unrivaled Luxury & Comfort"
      description="Indulge in an exquisite stay where every detail is crafted for your utmost pleasure. Discover opulent rooms, world-class amenities, and impeccable service at the heart of the city."
      primaryButton={{
        text: "Explore Rooms",
        href: "#rooms",
      }}
      secondaryButton={{
        text: "Book Your Stay",
        href: "#contact",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-modern-living-room-illuminated-by-lantern-generated-by-ai_188544-21373.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/asian-tourist-messaging-smartphone_482257-103298.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="A Sanctuary of Sophistication"
      descriptions={[
        "Nestled in the vibrant heart of [City Name], Elysian Hotel offers a unique blend of classic elegance and modern luxury. Our commitment to exceptional service ensures a memorable experience for every guest, whether you're here for business or leisure.",
        "From our thoughtfully designed accommodations to our gourmet dining options and serene spa, every aspect of Elysian Hotel is curated to provide a haven of tranquility and indulgence. Discover a place where timeless charm meets contemporary comfort.",
      ]}
      primaryButton={{
        text: "Discover Our Story",
        href: "#",
      }}
    />
    </SectionErrorBoundary>
  </div>

  <div id="amenities" data-section="amenities">
    <SectionErrorBoundary name="amenities">
          <FeaturesImageBento
      tag="Our Offerings"
      title="Unforgettable Experiences Await"
      description="Immerse yourself in a world of luxury with our premium amenities and services, designed to cater to your every desire."
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-polyamorous-people-with-laptop_23-2149246756.jpg",
          href: "#",
          title: "Luxurious Rooms",
          description: "Spacious and elegant accommodations",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/hammocks-spa-with-wooden-boxes_1203-1121.jpg",
          href: "#",
          title: "Breathtaking Views",
          description: "Infinity pool with stunning city vistas",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sauna-panoramic-view-scandinavian-style_169016-68894.jpg",
          href: "#",
          title: "Rejuvenating Spa",
          description: "Relax and unwind with world-class treatments",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/catering-buffet_74190-3791.jpg",
          href: "#",
          title: "Gourmet Dining",
          description: "Culinary delights for every palate",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-placing-weight-plates-bar_23-2148284927.jpg",
          href: "#",
          title: "State-of-the-Art Gym",
          description: "Stay fit with premium equipment",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/restaurant-hall-with-round-square-tables-some-chairs-plants_140725-8030.jpg",
          href: "#",
          title: "Event & Meeting Spaces",
          description: "Sophisticated venues for any occasion",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/empty-chairs-grass-field-mountains-nature_53876-23280.jpg",
          href: "#",
          title: "Panoramic Views",
          description: "Spectacular vistas from every window",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsIconCards
      tag="Our Legacy"
      title="Excellence in Hospitality"
      description="A testament to our dedication, we continuously strive to exceed expectations and set new standards in luxury."
      metrics={[
        {
          icon: Award,
          title: "Years of Service",
          value: "25+",
        },
        {
          icon: Star,
          title: "Guest Satisfaction",
          value: "9.8/10",
        },
        {
          icon: Building2,
          title: "Rooms & Suites",
          value: "150+",
        },
        {
          icon: Coffee,
          title: "International Awards",
          value: "10+",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialQuoteCards
      tag="What Our Guests Say"
      title="Stories of Unforgettable Stays"
      description="Read glowing reviews from our cherished guests who have experienced the magic of Elysian Hotel."
      testimonials={[
        {
          name: "Sophia R.",
          role: "Frequent Traveler",
          quote: "Elysian Hotel is my absolute favorite. The service is impeccable, the rooms are stunning, and the dining is a culinary delight. Truly a home away from home!",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-talking-mobile-phone-waiting-area_107420-95801.jpg",
        },
        {
          name: "Liam K.",
          role: "Business Executive",
          quote: "For my business trips, Elysian Hotel provides the perfect blend of comfort and convenience. The staff is always attentive, making every stay seamless and enjoyable.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-hipster-beautiful-couple-love-making-selfie-photo-tropical-beach-summer-vacation-happy-together-honeymoon-colorful-style-sunglasses-headphones-smiling-happy-having-fun-positive_285396-5754.jpg",
        },
        {
          name: "Olivia M.",
          role: "Leisure Guest",
          quote: "A truly luxurious escape! The spa treatments were divine, and the views from our suite were breathtaking. Can't wait to return to this paradise.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-lady-poses-before-dark-wooden-windows_8353-465.jpg",
        },
        {
          name: "Noah J.",
          role: "Couple on Honeymoon",
          quote: "Our honeymoon at Elysian Hotel was nothing short of magical. Every moment felt special, thanks to the warm hospitality and romantic ambiance.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-enjoying-her-free-time-with-book_1098-1677.jpg",
        },
        {
          name: "Ava P.",
          role: "Family Vacationer",
          quote: "Elysian Hotel exceeded our family's expectations. The kids loved the pool, and we appreciated the thoughtful amenities. A fantastic vacation spot!",
          imageSrc: "http://img.b2bpic.net/free-photo/two-attractive-female-best-friends-happy-meet-together-outdoor-cafeteria-after-spending-summer-holidays-abroad-have-pleasant-talk-with-cup-coffee_273609-2313.jpg",
        },
        {
          name: "Ethan L.",
          role: "Travel Blogger",
          quote: "As a travel blogger, I've seen many hotels, but Elysian stands out. Its unique charm, combined with top-notch service, makes it a must-visit destination.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-male-entrepreneur-relaxing-office-after-having-online-meeting-computer_637285-6798.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="social-proof" data-section="social-proof">
    <SectionErrorBoundary name="social-proof">
          <SocialProofMarquee
      tag="Trusted By"
      title="Recognized for Excellence"
      description="Proudly partnering with leading travel organizations and featured in prestigious publications."
      names={[
        "Forbes Travel Guide",
        "Michelin Guide",
        "Condé Nast Traveler",
        "Travel + Leisure",
        "AAA Five Diamond",
        "Luxury Lifestyle Awards",
        "The World's 50 Best Hotels",
        "TripAdvisor Hall of Fame",
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="rooms" data-section="rooms">
    <SectionErrorBoundary name="rooms">
          <PricingSimpleCards
      tag="Our Accommodations"
      title="Rooms & Suites Designed for You"
      description="Choose from our exquisite collection of rooms and suites, each offering a unique blend of comfort, style, and amenities."
      plans={[
        {
          tag: "Comfort",
          price: "$300/night",
          description: "Elegant room with city views and all essential amenities.",
          features: [
            "King-size bed",
            "High-speed Wi-Fi",
            "Marble bathroom",
            "Minibar",
            "24/7 Room Service",
          ],
        },
        {
          tag: "Deluxe",
          price: "$550/night",
          description: "Spacious deluxe room with premium views and enhanced features.",
          features: [
            "Queen/Twin beds",
            "Private balcony",
            "Luxury toiletries",
            "Smart TV",
            "Complimentary Breakfast",
          ],
        },
        {
          tag: "Executive Suite",
          price: "$900/night",
          description: "Opulent suite with separate living area and exclusive services.",
          features: [
            "Super King bed",
            "Dedicated concierge",
            "Jacuzzi bath",
            "Dining area",
            "Access to Executive Lounge",
          ],
        },
        {
          tag: "Presidential Suite",
          price: "$1500/night",
          description: "The ultimate luxury experience with panoramic views and bespoke services.",
          features: [
            "Custom designed interior",
            "Personal butler",
            "Private chef option",
            "Exclusive rooftop access",
            "Champagne on arrival",
          ],
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="Have Questions?"
      title="Frequently Asked Questions"
      description="Find quick answers to the most common inquiries about your stay at Elysian Hotel."
      items={[
        {
          question: "What are your check-in and check-out times?",
          answer: "Check-in is at 3:00 PM, and check-out is at 12:00 PM. Early check-in or late check-out may be available upon request and subject to availability, additional charges may apply.",
        },
        {
          question: "Do you offer airport transportation?",
          answer: "Yes, we offer luxury airport transfer services. Please contact our concierge desk at least 24 hours in advance to arrange your pick-up or drop-off.",
        },
        {
          question: "Is breakfast included in the room rate?",
          answer: "Breakfast inclusion varies by room type and booking package. Please refer to your booking confirmation or inquire at the reception for details.",
        },
        {
          question: "Do you have pet-friendly rooms?",
          answer: "While we love pets, Elysian Hotel maintains a strict no-pet policy to ensure comfort for all guests. Service animals are welcome with prior notification.",
        },
        {
          question: "What amenities are available for guests?",
          answer: "Guests have access to our infinity pool, state-of-the-art fitness center, rejuvenating spa, multiple gourmet restaurants, and a dedicated concierge service.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/senior-tourist-doing-check-routine_482257-76547.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Ready to Indulge?"
      text="Reserve Your Unforgettable Stay Today"
      primaryButton={{
        text: "Book Now",
        href: "#",
      }}
      secondaryButton={{
        text: "Contact Us",
        href: "#",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
