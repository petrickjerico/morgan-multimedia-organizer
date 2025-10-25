import { H3Text, MutedText } from '@/components/typography'
import React from 'react'

export default function SonglistConfirmationFormPage() {
    return (
        <div className="flex flex-col">
            <div className="flex flex-col items-left text-left">
                <H3Text>Konfirmasi </H3Text>
                <MutedText>
                    Periksa kembali formulir yang sudah diisi.{' '}
                    <strong>
                        Formulir yang sudah dikumpulkan tidak bisa diedit
                        kembali.
                    </strong>
                </MutedText>
            </div>
        </div>
    )
}
