import { Label } from '@/components/ui/label'
import { DatePicker } from '../ui/date-picker'

export default function FormDatePicker({
    label,
    id,
    placeholder,
    required,
}: {
    label: string
    id: string
    placeholder?: string
    required?: boolean
}) {
    return (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor={id}>
                {label}
                {required && <span className="text-red-500">*</span>}
            </Label>
            <DatePicker placeholder={placeholder} />
        </div>
    )
}
