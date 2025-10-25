'use client'

import * as React from 'react'
import { CalendarIcon, ChevronDownIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Label } from '@/components/ui/label'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import { MutedText, ParagraphText } from '../typography'

export function DatePicker({
    placeholder = 'Select date',
}: {
    placeholder?: string
}) {
    const [open, setOpen] = React.useState(false)
    const [date, setDate] = React.useState<Date | undefined>(undefined)

    return (
        <div className="flex flex-col gap-3">
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        id="date"
                        className="w-full justify-start items-middle font-normal"
                    >
                        <CalendarIcon className="text-muted-foreground" />
                        {date ? (
                            <ParagraphText>
                                {date.toLocaleDateString()}
                            </ParagraphText>
                        ) : (
                            <MutedText>{placeholder}</MutedText>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent
                    className="w-full overflow-hidden p-0"
                    align="start"
                >
                    <Calendar
                        mode="single"
                        selected={date}
                        captionLayout="dropdown"
                        onSelect={(date) => {
                            setDate(date)
                            setOpen(false)
                        }}
                    />
                </PopoverContent>
            </Popover>
        </div>
    )
}
