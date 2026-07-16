export interface MegaMenuLink {
  label: string;
  url: string;
}

export interface MegaMenuColumn {
  title: string;
  links: MegaMenuLink[];
}

export const megaMenuData: MegaMenuColumn[] = [
  {
    title: "Featured",
    links: [
      { label: "New Arrivals", url: "/shop?category=Featured&subcategory=New%20Arrivals" },
      { label: "Best Sellers", url: "/shop?category=Featured&subcategory=Best%20Sellers" },
      { label: "Trending Now", url: "/shop?category=Featured&subcategory=Trending%20Now" },
      { label: "Limited Edition", url: "/shop?category=Featured&subcategory=Limited%20Edition" },
      { label: "Ready to Ship", url: "/shop?category=Featured&subcategory=Ready%20to%20Ship" }
    ]
  },
  {
    title: "T-Shirts & Apparel",
    links: [
      { label: "Oversized T-Shirts", url: "/shop?category=T-Shirts%20%26%20Apparel&subcategory=Oversized%20T-Shirts" },
      { label: "Regular Fit", url: "/shop?category=T-Shirts%20%26%20Apparel&subcategory=Regular%20Fit" },
      { label: "Polo T-Shirts", url: "/shop?category=T-Shirts%20%26%20Apparel&subcategory=Polo%20T-Shirts" },
      { label: "Hoodies", url: "/shop?category=T-Shirts%20%26%20Apparel&subcategory=Hoodies" },
      { label: "Sweatshirts", url: "/shop?category=T-Shirts%20%26%20Apparel&subcategory=Sweatshirts" }
    ]
  },
  {
    title: "Sports & Teamwear",
    links: [
      { label: "Sports Jerseys", url: "/shop?category=Sports%20%26%20Teamwear&subcategory=Sports%20Jerseys" },
      { label: "Gym Wear", url: "/shop?category=Sports%20%26%20Teamwear&subcategory=Gym%20Wear" },
      { label: "Cricket Jerseys", url: "/shop?category=Sports%20%26%20Teamwear&subcategory=Cricket%20Jerseys" },
      { label: "Football Jerseys", url: "/shop?category=Sports%20%26%20Teamwear&subcategory=Football%20Jerseys" },
      { label: "Team Uniforms", url: "/shop?category=Sports%20%26%20Teamwear&subcategory=Team%20Uniforms" }
    ]
  },
  {
    title: "Custom Printing",
    links: [
      { label: "Text Printing", url: "/shop?category=Custom%20Printing&subcategory=Text%20Printing" },
      { label: "Logo Printing", url: "/shop?category=Custom%20Printing&subcategory=Logo%20Printing" },
      { label: "Photo Printing", url: "/shop?category=Custom%20Printing&subcategory=Photo%20Printing" },
      { label: "Embroidery", url: "/shop?category=Custom%20Printing&subcategory=Embroidery" },
      { label: "DTF & Screen Printing", url: "/shop?category=Custom%20Printing&subcategory=DTF%20%26%20Screen%20Printing" }
    ]
  },
  {
    title: "Bulk & Business",
    links: [
      { label: "Corporate Orders", url: "/shop?category=Bulk%20%26%20Business&subcategory=Corporate%20Orders" },
      { label: "School & College Orders", url: "/shop?category=Bulk%20%26%20Business&subcategory=School%20%26%20College%20Orders" },
      { label: "Festival & Function Orders", url: "/shop?category=Bulk%20%26%20Business&subcategory=Festival%20%26%20Function%20Orders" },
      { label: "Brand Merchandise", url: "/shop?category=Bulk%20%26%20Business&subcategory=Brand%20Merchandise" },
      { label: "Get a Free Quote", url: "/shop?category=Bulk%20%26%20Business&subcategory=Get%20a%20Free%20Quote" }
    ]
  },
  {
    title: "Quick Links",
    links: [
      { label: "Contact Studio", url: "/contact" },
      { label: "Customizer", url: "/#customizer" },
      { label: "Size Guide", url: "/shop" },
      { label: "FAQs", url: "/shop" },
      { label: "New arrivals", url: "/shop?category=Featured&subcategory=New%20Arrivals" }
    ]
  }
];
