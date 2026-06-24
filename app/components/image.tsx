"use client"

import { MdHideImage } from "react-icons/md"
import ImageNext from "next/image"
import { StaticImport } from "next/dist/shared/lib/get-img-props"
import { useState } from "react"

interface IProps {
    alt: string,
    scr?: string | StaticImport,
    width: number,
    height: number,
    size: number
}

export function Image({ alt, scr, width, height, size }: IProps) {
    const [error, setError] = useState<boolean>(false)
    return (
        <div className="mb-2 relative text-slate-200 w-26 h-26 rounded-lg overflow-hidden flex items-center justify-center"
            style={{
                height: height,
                width: width,
            }}>
            {
                scr && !error ? <ImageNext
                    alt={alt}
                    src={scr}
                    onError={() => setError(true)}
                    fill
                /> : <MdHideImage size={size} />
            }
        </div>
    )
}