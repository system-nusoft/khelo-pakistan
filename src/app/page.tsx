import { BASE_URL } from "@/constants/common";
import { Metadata } from "next";
import Competition from "./components/Competition/Competiton";
import ContactUsForm from "./components/ContactUsForm/ContactUsForm";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import HomeHero from "./components/HomeHero/HomeHero";
import OurImpact from "./components/OurImpact/OurImpact";
import Partnership from "./components/Partnership/Partnership";
import OGHome from "./public/assets/images/og-home.png";

export const metadata: Metadata = {
  title: "Khelo Pakistan | Discover Pakistan’s Fastest Runners and Elevate the Future of Athletics",
  description:
    "Join a nationwide initiative to find Pakistan’s fastest runners across all age groups. With events in universities and public spaces, we are building a thriving sports culture while identifying elite talent. Be part of the movement shaping Pakistan’s athletic future.",
  openGraph: {
    title: "Discovering the Speed That Defines Pakistan",
    description:
      "Bringing the thrill of speed to universities and public spaces across Pakistan, we are on a mission to find the nation’s fastest athletes. With over 15,000 participants recorded annually, elite runners will be identified to reshape the future of sports and inspire the next generation.",
    images: [
      {
        url: `${BASE_URL}${OGHome.src}`,
        alt: "KP-Home",
      },
    ],
    siteName: "Khelo Pakistan",
    type: "website",
  },
};

const Homepage = () => {
  return (
    <>
      <main className={`pt-5 min-h-screen`}>
        <Header />
        <HomeHero />
        <OurImpact />
        <Competition />
        <Partnership />
        <ContactUsForm />
        <Footer />
      </main>
    </>
  );
};

export default Homepage;
