'use client'

import {
    ArrowLeftRight,
    BookOpen,
    Calendar,
    Home,
    Megaphone,
    UsersRound,
    Captions,
    Airplay,
    CalendarPlus,
    Database,
    BookOpenText,
    AudioWaveform,
    Command,
    GalleryVerticalEnd,
} from 'lucide-react'

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from '@/components/ui/sidebar'
import { NavUser } from './nav-user'
import { TeamSwitcher } from './team-switcher'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

// Menu items.
const sidebarItems = [
    {
        group: 'MEMBER',
        items: [
            {
                title: 'Roster',
                url: '#roster',
                icon: Calendar,
            },
            {
                title: 'Tukar Tugas',
                url: '#tukar-tugas',
                icon: ArrowLeftRight,
            },
            {
                title: 'Panduan',
                url: '#panduan',
                icon: BookOpen,
            },
            {
                title: 'Tim',
                url: '#tim',
                icon: UsersRound,
            },
        ],
    },
    {
        group: 'UMAT',
        items: [
            {
                title: 'Songlist',
                url: '#songlist',
                icon: Calendar,
            },
            {
                title: 'Pengumuman',
                url: '#pengumuman',
                icon: Megaphone,
            },
            {
                title: 'Liturgi',
                url: '#liturgi',
                icon: Captions,
            },
            {
                title: 'Playlist',
                url: '#playlist',
                icon: Airplay,
            },
        ],
    },
    {
        group: 'SCHEDULER',
        items: [
            {
                title: 'Kelola Roster',
                url: '#kelola-roster',
                icon: CalendarPlus,
            },
        ],
    },
    {
        group: 'KOORDINATOR',
        items: [
            {
                title: 'Kelola Tim',
                url: '#kelola-tim',
                icon: UsersRound,
            },
            {
                title: 'Kelola Panduan',
                url: '#kelola-panduan',
                icon: BookOpenText,
            },
            {
                title: 'Kelola Bahan',
                url: '#kelola-bahan',
                icon: Database,
            },
        ],
    },
]

const data = {
    user: {
        name: 'shadcn',
        email: 'm@example.com',
        avatar: '/avatars/john-doe.png',
    },
    teams: [
        {
            name: 'Acme Inc',
            logo: GalleryVerticalEnd,
            plan: 'Enterprise',
        },
        {
            name: 'Acme Corp.',
            logo: AudioWaveform,
            plan: 'Startup',
        },
        {
            name: 'Evil Corp.',
            logo: Command,
            plan: 'Free',
        },
    ],
}

export function DashboardSidebar({
    ...props
}: React.ComponentProps<typeof Sidebar>) {
    const [activeUrl, setActiveUrl] = useState<string>('#home')

    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <TeamSwitcher teams={data.teams} />
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <Button
                                    className="w-full"
                                    onClick={() => {
                                        window.location.href = '/form'
                                    }}
                                >
                                    Isi form
                                </Button>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                    asChild
                                    isActive={activeUrl === '#home'}
                                    onClick={() => setActiveUrl('#home')}
                                >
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
                                        <SidebarMenuButton
                                            asChild
                                            isActive={activeUrl === item.url}
                                            onClick={() =>
                                                setActiveUrl(item.url)
                                            }
                                        >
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
            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
