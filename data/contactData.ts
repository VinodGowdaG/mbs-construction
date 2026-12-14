
import { siteConfig } from "@/lib/site";

export const contactData = {
  hero: {
    title: "Let's Build Your Next Project Together",

    subtitle:
      "Get in touch with MBS Constructions for Pre-Engineered Buildings, Warehouses, Civil Construction, Industrial Sheds, Roofing Solutions, Steel Fabrication and Turnkey Projects.",

    image: "/images/contact/contact-hero.png",
  },

  office: {
    company: siteConfig.name,

    address: siteConfig.address,

    phone: siteConfig.alternatePhone,

    alternatePhone: siteConfig.phone,

    email: siteConfig.email,

    website: "mbsconstructions.com",
  },

  businessHours: [
    {
      day: "Monday - Saturday",
      time: "9:00 AM - 6:00 PM",
    },
    {
      day: "Sunday",
      time: "Closed",
    },
  ],
};
