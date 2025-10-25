import * as React from 'react'

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

export function FormSelect({
    id,
    label,
    items,
    placeholder,
    required = false,
}: {
    id: string
    label: string
    items: { value: string; label: string }[]
    placeholder?: string
    required?: boolean
}) {
    return (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor={id}>
                {label}
                {required && <span className="text-red-500">*</span>}
            </Label>
            <Select>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}

export function FormGroupSelect({
    id,
    label,
    itemGroups,
    placeholder,
    required = false,
}: {
    id: string
    label: string
    itemGroups: { label: string; items: { value: string; label: string }[] }[]
    placeholder?: string
    required?: boolean
}) {
    return (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor={id}>
                {label}
                {required && <span className="text-red-500">*</span>}
            </Label>
            <Select>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent className="max-h-120 overflow-y-auto">
                    {itemGroups.map((group, index) => (
                        <SelectGroup
                            key={group.label}
                            className={
                                index === itemGroups.length - 1 ? 'pb-2' : ''
                            }
                        >
                            <SelectLabel>{group.label}</SelectLabel>
                            {group.items.map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}
