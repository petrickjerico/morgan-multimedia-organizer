import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function FormInput({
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
            <Input id={id} placeholder={placeholder} required={required} />
        </div>
    )
}
