import { Box, FolderMinus, Handbag, LayoutGrid, Users } from "lucide-react";

export const APP_ROUTES = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutGrid,
    disabled: true,
  },
  {
    name: "Product Management",
    href: "/products",
    icon: Box,
    disabled: false,
  },
  {
    name: "Order Management",
    href: "/orders",
    icon: Handbag,
    disabled: true,
  },
  {
    name: "Customer Management",
    href: "/customers",
    icon: Users,
    disabled: true,
  },
  {
    name: "Reports",
    href: "/reports",
    icon: FolderMinus,
    disabled: true,
  },
];
