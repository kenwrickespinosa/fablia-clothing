import type React from "react"

type Children = {
    children: React.ReactNode
    className?: string
}

export default function GuestLayout({children, className}: Children) {
    return (
        <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className ?? ""}`}>{children}</div>
    )
}