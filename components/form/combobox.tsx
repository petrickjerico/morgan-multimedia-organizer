import { Label } from '@/components/ui/label'
import { Combobox } from '@/components/ui/combobox'

export default function FormCombobox({
    label,
    items,
    id,
    valuePlaceholder,
    searchPlaceholder,
    required,
    currentValue,
    emptyMessage,
}: {
    label: string
    items: { label: string; value: string }[]
    id: string
    valuePlaceholder?: string
    searchPlaceholder?: string
    required?: boolean
    currentValue?: string
    emptyMessage?: string
}) {
    return (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor={id}>
                {label}
                {required && <span className="text-red-500">*</span>}
            </Label>
            <Combobox
                items={items}
                currentValue={currentValue}
                valuePlaceholder={valuePlaceholder}
                searchPlaceholder={searchPlaceholder}
                emptyMessage={emptyMessage}
            />
        </div>
    )
}
