import { ArrowLeftRight, BookOpen, Calendar, Home, Megaphone, UsersRound, Captions, Airplay, CalendarPlus, Database, BookOpenText } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Menu items.
const sidebarItems = [
  {
    group: 'MEMBER',
    items: [
      {
        title: "Roster",
        url: "#roster",
        icon: Calendar,
      },
      {
        title: "Tukar Tugas",
        url: "#tukar-tugas",
        icon: ArrowLeftRight,
      },
      {
        title: "Panduan",
        url: "#panduan",
        icon: BookOpen,
      },
      {
        title: "Tim",
        url: "#tim",
        icon: UsersRound,
      },
    ]
  },
  {
    group: 'UMAT',
    items: [
      {
        title: "Songlist",
        url: "#songlist",
        icon: Calendar,
      },
      {
        title: "Pengumuman",
        url: "#pengumuman",
        icon: Megaphone,
      },
      {
        title: "Liturgi",
        url: "#liturgi",
        icon: Captions,
      },
      {
        title: "Playlist",
        url: "#playlist",
        icon: Airplay,
      },
    ]
  },
  {
    group: 'SCHEDULER',
    items: [
      {
        title: "Kelola Roster",
        url: "#kelola-roster",
        icon: CalendarPlus,
      },
    ]
  },
  {
    group: 'KOORDINATOR',
    items: [
      {
        title: "Kelola Tim",
        url: "#kelola-tim",
        icon: UsersRound,
      },
      {
        title: "Kelola Panduan",
        url: "#kelola-panduan",
        icon: BookOpenText,
      },
      {
        title: "Kelola Bahan",
        url: "#kelola-bahan",
        icon: Database,
      },
    ]
  },
]

export function DashboardSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="#home">
                    <Home />
                    <span>Home</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {sidebarItems.map((group) => (
          <SidebarGroup key={group.group}>
            <SidebarGroupLabel>{group.group}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}