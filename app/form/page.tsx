'use client'

import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import {
    H2Text,
    H3Text,
    MutedText,
    ParagraphText,
} from '@/components/typography'
import { Button } from '@/components/ui/button'
import { SelectTypeButton } from '@/components/custom-buttons'
import { MATERIAL_TYPES } from '@/lib/constants/material-types'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'
import { Separator } from '@/components/ui/separator'

export default function FormPage() {
    const [isSelectingType, setIsSelectingType] = useState(false)

    const handleBack = () => {
        if (isSelectingType) {
            setIsSelectingType(false)
        } else {
            window.history.back()
        }
    }

    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
            <div className="max-w-5xl w-full">
                <div className={cn('flex flex-col w-full')}>
                    <Card className="overflow-hidden p-0 gap-0">
                        <CardHeader className="p-0 gap-0">
                            <div className="flex flex-row items-center text-center p-4 gap-5">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="rounded-full"
                                    type="button"
                                    onClick={handleBack}
                                >
                                    <ChevronLeftIcon />
                                </Button>
                                <H3Text>Formulir materi</H3Text>
                            </div>
                            <Separator />
                        </CardHeader>
                        <CardContent>
                            <div className="grid p-12 md:grid-cols-2 gap-4">
                                <div className="flex flex-col">
                                    <div className="flex flex-col items-left text-left">
                                        <H2Text>Kumpulkan bahan misa</H2Text>
                                        <MutedText>
                                            Kirim materi pelengkap untuk
                                            ditayangkan di gereja
                                        </MutedText>
                                    </div>
                                </div>
                                {!isSelectingType && (
                                    <FormLandingPage
                                        setIsSelectingType={setIsSelectingType}
                                    />
                                )}
                                {isSelectingType && <FormTypeSelectionPage />}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function FormLandingPage({
    setIsSelectingType,
}: {
    setIsSelectingType: (isSelecting: boolean) => void
}) {
    const handleOnClick = () => {
        setIsSelectingType(true)
    }

    return (
        <div className="flex flex-col gap-16">
            <div className="relative flex flex-col items-center justify-center gap-4">
                <ParagraphText>
                    Formulir ini digunakan untuk mengumpulkan file dan informasi
                    seperti lagu kor, pengumuman, dan/atau tata perayaan
                    ekaristi yang akan digunakan saat misa pada tanggal yang
                    ditentukan.
                </ParagraphText>
                <ParagraphText>
                    Seluruh data dari formulir yang terkumpul akan diakses oleh
                    tim multimedia dan ditayangkan dalam gereja.
                </ParagraphText>
                <ParagraphText>
                    <strong>
                        Siapkan bahan dan file yang ingin diunggah sebelum
                        lanjut ke tahap berikutnya.
                    </strong>
                </ParagraphText>
            </div>
            <Button
                variant="default"
                type="button"
                className="w-full mt-4"
                onClick={handleOnClick}
            >
                <ChevronRightIcon /> Lanjut
            </Button>
        </div>
    )
}

function FormTypeSelectionPage() {
    const router = useRouter()
    const [selection, setSelection] = useState<string | null>(null)

    const handleOnClick = () => {
        if (selection) {
            console.log(selection)
            router.push(`/form/${selection}`) // Navigate to the selected form page
        }
    }
    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-col items-left text-left gap-4">
                <ParagraphText>
                    <strong>Materi apa yang ingin anda kumpulkan?</strong>
                </ParagraphText>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {MATERIAL_TYPES.map((type, index) => (
                        <SelectTypeButton
                            key={index}
                            icon={
                                <type.icon
                                    style={{ width: '24px', height: '24px' }}
                                />
                            }
                            title={type.title}
                            description={type.description}
                            isSelected={selection === type.type}
                            onClick={() => setSelection(type.type)}
                        />
                    ))}
                </div>
            </div>
            <Button
                variant="default"
                type="button"
                className="w-full mt-4"
                disabled={!selection}
                onClick={handleOnClick}
            >
                <ChevronRightIcon /> Lanjut
            </Button>
        </div>
    )
}
