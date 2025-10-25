import FormInput from '@/components/form/input'
import { H3Text, MutedText } from '@/components/typography'
import { Input } from '@/components/ui/input'
import { Label } from '@radix-ui/react-dropdown-menu'
import React from 'react'

export default function SonglistBasicInfoFormPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col items-left text-left">
                <H3Text>Informasi</H3Text>
                <MutedText>Masukkan informasi pribadi</MutedText>
            </div>
            <div className="flex flex-col gap-6">
                <FormInput
                    label="Nama"
                    id="full-name"
                    placeholder="Ketik nama Anda"
                    required
                />
                <FormInput
                    label="Nomor kontak"
                    id="phone-number"
                    placeholder="cth. (+62) 812-3456-7890"
                    required
                />
            </div>
        </div>
    )
}
