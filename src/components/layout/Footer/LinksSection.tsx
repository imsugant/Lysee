import React from "react";
import { FooterLinks } from "./footer.types";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { BRAND } from "@/lib/brand";

const footerLinksData: FooterLinks[] = [
  {
    id: 1,
    title: "Company",
    children: [
      {
        id: 11,
        label: `About ${BRAND.name}`,
        url: `${ROUTES.HOME}#brand-story`,
      },
      {
        id: 12,
        label: "Contact",
        url: ROUTES.CONTACT,
      },
    ],
  },
  {
    id: 2,
    title: "Policies",
    children: [
      {
        id: 21,
        label: "Privacy Policy",
        url: "#privacy",
      },
      {
        id: 22,
        label: "Refund Policy",
        url: "#refund",
      },
      {
        id: 23,
        label: "Shipping Policy",
        url: "#shipping",
      },
      {
        id: 24,
        label: "Terms",
        url: "#terms",
      },
    ],
  },
  {
    id: 3,
    title: "Support",
    children: [
      {
        id: 31,
        label: "Track Order",
        url: `${ROUTES.ACCOUNT}?tab=orders`,
      },
      {
        id: 32,
        label: "FAQ",
        url: `${ROUTES.HOME}#faq`,
      },
      {
        id: 33,
        label: "Newsletter",
        url: `${ROUTES.HOME}#newsletter`,
      },
    ],
  },
];

const LinksSection = () => {
  return (
    <>
      {footerLinksData.map((item) => (
        <section className="flex flex-col mt-5" key={item.id}>
          <h3 className="font-medium text-sm md:text-base uppercase tracking-widest mb-6">
            {item.title}
          </h3>
          {item.children.map((link) => (
            <Link
              href={link.url}
              key={link.id}
              className="text-black/60 hover:text-black transition-all text-sm md:text-base mb-4 w-fit"
            >
              {link.label}
            </Link>
          ))}
        </section>
      ))}
    </>
  );
};

export default LinksSection;
