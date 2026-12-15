export type NavigationMenuKey = "tools" | "guides";

export type NavigationMenu = {
  eyebrow: string;
  items: { description: string; href: string; label: string }[];
  summary: string;
  title: string;
  viewAllHref: string;
  viewAllLabel: string;
};

export type NavigationMenus = Record<NavigationMenuKey, NavigationMenu>;
