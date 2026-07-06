import type { MegaMenuCategory } from "@/components/layout/MegaMenu";

export const navigationCategories: MegaMenuCategory[] = [
  {
    label: "Women",
    href: "/category/women",
    groups: [
      {
        heading: "Clothing",
        links: [
          { label: "Dresses", href: "/category/women-dresses" },
          { label: "Tops", href: "/category/women-tops" },
          { label: "Outerwear", href: "/category/women-outerwear" },
        ],
      },
      {
        heading: "Shoes",
        links: [
          { label: "Sneakers", href: "/category/women-sneakers" },
          { label: "Heels", href: "/category/women-heels" },
          { label: "Boots", href: "/category/women-boots" },
        ],
      },
    ],
  },
  {
    label: "Men",
    href: "/category/men",
    groups: [
      {
        heading: "Clothing",
        links: [
          { label: "Shirts", href: "/category/men-shirts" },
          { label: "Jeans", href: "/category/men-jeans" },
          { label: "Jackets", href: "/category/men-jackets" },
        ],
      },
      {
        heading: "Shoes",
        links: [
          { label: "Sneakers", href: "/category/men-sneakers" },
          { label: "Boots", href: "/category/men-boots" },
        ],
      },
    ],
  },
  {
    label: "Accessories",
    href: "/category/accessories",
    groups: [
      {
        heading: "Shop by Type",
        links: [
          { label: "Bags", href: "/category/bags" },
          { label: "Watches", href: "/category/watches" },
          { label: "Jewelry", href: "/category/jewelry" },
        ],
      },
    ],
  },
  {
    label: "Sale",
    href: "/category/sale",
  },
];
