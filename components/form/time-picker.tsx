import { Label } from '@/components/ui/label'
import { TimePicker } from '../ui/time-picker'

export default function FormTimePicker({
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
            <TimePicker />
        </div>
    )
}
