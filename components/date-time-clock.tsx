'use client'

import React, { useEffect, useState } from 'react'
import { Label } from './ui/label'

export default function DateTimeClock() {
    const [dateTime, setDateTime] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(() => {
            setDateTime(new Date())
        }, 60000) // Update every minute
        return () => clearInterval(timer)
    }, [])

    const formattedDate = dateTime.toLocaleDateString('en-UK', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
    const formattedTime = dateTime.toLocaleTimeString('en-UK', {
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
    })

    return (
        <div className="p-4 rounded-xl outline outline-muted">
            <div
                style={{
                    fontFamily: 'monospace',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '1rem',
                }}
            >
                <Label className="font-bold">{formattedDate}</Label>
                <Label>{formattedTime}</Label>
            </div>
        </div>
    )
}
