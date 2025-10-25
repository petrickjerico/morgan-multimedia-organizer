import { Airplay, Captions, ClipboardPenLine, Megaphone } from 'lucide-react'

export const MATERIAL_TYPES = [
    {
        icon: ClipboardPenLine,
        type: 'songlist',
        title: 'Songlist',
        description: 'Daftar lagu misa dari kor',
    },
    {
        icon: Megaphone,
        type: 'pengumuman',
        title: 'Pengumuman',
        description: 'Daftar pengumuman dibaca di akhir misa',
    },
    {
        icon: Captions,
        type: 'liturgi',
        title: 'Liturgi',
        description: 'Catatan dan tambahan untuk misa khusus',
    },
    {
        icon: Airplay,
        type: 'playlist',
        title: 'Playlist',
        description: 'Media yang ditayangkan sebelum misa',
    },
]
