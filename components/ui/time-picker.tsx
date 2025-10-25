'use client'

import * as React from 'react'
import { CalendarIcon, ChevronDownIcon, ClockIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import { MutedText, ParagraphText } from '../typography'
import { TimePicker as TimePickerComponent } from '@/components/ui/datetime-picker'
import { STUB_TIME_SELECTIONS } from '@/lib/stubs/form'

export function TimePicker({
    placeholder = 'Select time',
}: {
    placeholder?: string
}) {
    const [open, setOpen] = React.useState(false)
    const [time, setTime] = React.useState<Date | undefined>(undefined)

    const handleTimeClick = (time: string) => {
        const [hour, minute] = time.split(':').map(Number)
        const now = new Date()
        now.setHours(hour, minute, 0, 0)
        setTime(now)
        setOpen(false)
    }

    return (
        <div className="flex flex-col gap-3">
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        id="time"
                        className="w-full justify-start items-middle font-normal"
                    >
                        <ClockIcon className="text-muted-foreground" />
                        {time ? (
                            <ParagraphText>
                                {time.toLocaleTimeString('en-UK', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </ParagraphText>
                        ) : (
                            <MutedText>{placeholder}</MutedText>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0" align="start">
                    <div className="flex flex-col p-0">
                        <div className="p-4">
                            <TimePickerComponent
                                date={time}
                                onChange={setTime}
                                granularity="minute"
                            />
                        </div>
                        <Separator />
                        <div className="flex flex-col gap-2 p-4">
                            <MutedText className="text-xs text-neutral-400">
                                atau pilih:
                            </MutedText>
                            <div className="grid grid-cols-3 gap-2">
                                {STUB_TIME_SELECTIONS.map((t) => (
                                    <Button
                                        key={t}
                                        variant={
                                            t ===
                                            time?.toLocaleTimeString('en-UK', {
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })
                                                ? 'default'
                                                : 'secondary'
                                        }
                                        size="sm"
                                        className="justify-center w-auto"
                                        onClick={() => handleTimeClick(t)}
                                    >
                                        {t}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    )
}
