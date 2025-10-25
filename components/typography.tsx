export function H1Text({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h1
            className="scroll-m-20 text-center text-4xl font-extrabold text-balance"
            {...props}
        >
            {children}
        </h1>
    )
}

export function H2Text({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h2 className="scroll-m-20 text-3xl font-semibold" {...props}>
            {children}
        </h2>
    )
}

export function H3Text({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h3 className="scroll-m-20 text-2xl font-semibold" {...props}>
            {children}
        </h3>
    )
}

export function H4Text({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h4 className="scroll-m-20 text-xl font-semibold" {...props}>
            {children}
        </h4>
    )
}

export function ParagraphText({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p className="text-[14px] leading-5" {...props}>
            {children}
        </p>
    )
}

export function BlockquoteText({
    children,
    ...props
}: {
    children: React.ReactNode
} & React.BlockquoteHTMLAttributes<HTMLElement>) {
    return (
        <blockquote className="mt-6 border-l-2 pl-6 italic" {...props}>
            {children}
        </blockquote>
    )
}

export function InlineCodeText({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
    return (
        <code
            className="bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold"
            {...props}
        >
            {children}
        </code>
    )
}

export function ListText({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLUListElement>) {
    return (
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2" {...props}>
            {children}
        </ul>
    )
}

export function LeadText({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p className="text-muted-foreground text-xl" {...props}>
            {children}
        </p>
    )
}

export function LargeText({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className="text-lg font-semibold" {...props}>
            {children}
        </div>
    )
}

export function SmallText({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
    return (
        <small className="text-sm leading-none font-medium" {...props}>
            {children}
        </small>
    )
}

export function MutedText({
    children,
    ...props
}: { children: React.ReactNode } & React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p className="text-muted-foreground text-sm" {...props}>
            {children}
        </p>
    )
}
