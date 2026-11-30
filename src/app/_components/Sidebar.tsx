"use client";
import Link from "next/link";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

// サイドメニューの項目
const menus = [
  { href: "/home", label: "TOP", icon: <HomeIcon /> },
  { href: "/search", label: "社員検索", icon: <SearchIcon /> },
  { href: "/regist", label: "社員登録", icon: <PersonAddIcon /> },
];

export const Sidebar = () => {
  return (
    <Drawer
      variant="permanent"
      sx={{ "& .MuiDrawer-paper": { width: "180px" } }}
    >
      <Toolbar />
      <List>
        {menus.map((menu) => (
          <ListItemButton key={menu.href} component={Link} href={menu.href}>
            <ListItemIcon>{menu.icon}</ListItemIcon>
            <ListItemText primary={menu.label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
};
