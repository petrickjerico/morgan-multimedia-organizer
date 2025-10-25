'use client'

import * as React from 'react'
import { Check, ChevronsUpDown } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import { MutedText, ParagraphText } from '../typography'

export function Combobox({
    items,
    valuePlaceholder = 'Select item...',
    searchPlaceholder = 'Search item...',
    currentValue = '',
    emptyMessage = 'No item(s) found.',
}: {
    items: { label: string; value: string }[]
    valuePlaceholder?: string
    searchPlaceholder?: string
    currentValue?: string
    emptyMessage?: string
}) {
    const [open, setOpen] = React.useState(false)
    const [value, setValue] = React.useState(currentValue)

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild className="w-full">
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="justify-between"
                >
                    {value ? (
                        <ParagraphText className="font-normal">
                            {items.find((item) => item.value === value)?.label}
                        </ParagraphText>
                    ) : (
                        <MutedText className="font-normal text-muted-foreground">
                            {valuePlaceholder}
                        </MutedText>
                    )}
                    <ChevronsUpDown className="opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="p-0" align="start">
                <Command>
                    <CommandInput
                        placeholder={searchPlaceholder}
                        className="h-9"
                    />
                    <CommandList>
                        <CommandEmpty>{emptyMessage}</CommandEmpty>
                        <CommandGroup>
                            {items.map((item) => (
                                <CommandItem
                                    key={item.value}
                                    value={item.value}
                                    onSelect={(currentValue) => {
                                        setValue(
                                            currentValue === value
                                                ? ''
                                                : currentValue
                                        )
                                        setOpen(false)
                                    }}
                                >
                                    {item.label}
                                    <Check
                                        className={cn(
                                            'ml-auto',
                                            value === item.value
                                                ? 'opacity-100'
                                                : 'opacity-0'
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}
