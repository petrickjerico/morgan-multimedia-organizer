import { Button } from './ui/button'
import { H4Text, MutedText } from './typography'

export function SelectTypeButton({
    icon,
    title,
    description,
    isSelected = false,
    onClick,
    ...props
}: {
    icon?: React.ReactNode
    title?: string
    description?: string
    isSelected?: boolean
    onClick?: () => void
    [key: string]: any
}) {
    return (
        <Button
            variant="outline"
            size="lg"
            className={`justify-start flex-row items-center h-auto p-4 text-left gap-4 overflow-hidden ${isSelected ? 'border-blue-600 shadow-md' : ''} hover:cursor-pointer`}
            onClick={onClick}
            {...props}
        >
            {icon}
            <div className="flex flex-col text-left break-words">
                <H4Text className="text-lg font-regular overflow-ellipsis break-words">
                    {title}
                </H4Text>
                <MutedText className="text-xs text-neutral-400 whitespace-normal break-words tracking-tight leading-tight overflow-ellipsis">
                    {description}
                </MutedText>
            </div>
        </Button>
    )
}
