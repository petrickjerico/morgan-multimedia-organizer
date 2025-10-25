'use client'

import {
    H2Text,
    H3Text,
    MutedText,
    ParagraphText,
} from '@/components/typography'
import React, { useState } from 'react'
import SonglistBasicInfoFormPage from './pages/page-1-basic-info'
import SonglistMaterialDetailsFormPage from './pages/page-2-material-details'
import SonglistConfirmationFormPage from './pages/page-3-confirmation'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Check, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { defineStepper } from '@stepperize/react'
import { Separator } from '@/components/ui/separator'
import HorizontalTitleStepper from '@/components/stepper/title'

const { useStepper, steps, utils } = defineStepper(
    { id: 'basic-info', title: 'Informasi' },
    { id: 'material-details', title: 'Bahan' },
    { id: 'confirmation', title: 'Konfirmasi' }
)

export default function SonglistFormPage() {
    const stepper = useStepper()
    const stage = utils.getIndex(stepper.current.id)

    const handleNext = () => {
        if (stage < 2) {
            stepper.next()
        } else {
            // Implement submission logic here
            alert('Form submitted!')
        }
    }

    const handleBack = () => {
        if (stage > 0) {
            stepper.prev()
        } else {
            window.history.back()
        }
    }

    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
            <div className="max-w-5xl w-full">
                <div className={cn('flex flex-col w-full h-[90vh]')}>
                    <Card className="overflow-hidden p-0 gap-0 h-full">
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
                                <H3Text>Formulir Songlist</H3Text>
                            </div>
                        </CardHeader>
                        <Separator />
                        <CardContent className="h-full overflow-auto ">
                            <div className="flex px-0 py-12 md:flex-col gap-12">
                                <HorizontalTitleStepper
                                    steps={steps}
                                    currentValue={stage}
                                />
                                {stepper.switch({
                                    'basic-info': () => (
                                        <SonglistBasicInfoFormPage />
                                    ),
                                    'material-details': () => (
                                        <SonglistMaterialDetailsFormPage />
                                    ),
                                    confirmation: () => (
                                        <SonglistConfirmationFormPage />
                                    ),
                                })}
                            </div>
                        </CardContent>
                        <Separator />
                        <CardFooter className="p-4">
                            <div
                                className={cn(
                                    'flex flex-row items-center w-full gap-4',
                                    stage < 2
                                        ? 'justify-between'
                                        : 'justify-end'
                                )}
                            >
                                {stage < 2 && (
                                    <ParagraphText>
                                        <span className="text-destructive">
                                            *
                                        </span>{' '}
                                        Harus diisi
                                    </ParagraphText>
                                )}
                                <Button
                                    onClick={handleNext}
                                    style={{
                                        minWidth: '120px',
                                        minHeight: '40px',
                                    }}
                                >
                                    {stepper.switch({
                                        'basic-info': () => (
                                            <>
                                                Lanjut <ChevronRightIcon />
                                            </>
                                        ),
                                        'material-details': () => (
                                            <>
                                                Lanjut <ChevronRightIcon />
                                            </>
                                        ),
                                        confirmation: () => (
                                            <>
                                                Submit <Check />
                                            </>
                                        ),
                                    })}
                                </Button>
                            </div>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    )
}
