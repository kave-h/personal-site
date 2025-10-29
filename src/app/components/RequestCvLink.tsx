"use client";

import { HiOutlineDocumentArrowDown } from "react-icons/hi2";
import React from "react";

export default function RequestCvLink() {
    const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        alert("Please message me on LinkedIn to receive my CV.");
    };

    return (
        <a
            href="#"
            onClick={onClick}
            className="underline hover:text-gray-200 flex items-center gap-1"
            aria-label="Ask CV via LinkedIn"
            title="Ask CV via LinkedIn"
        >
            <HiOutlineDocumentArrowDown size={22} />
            CV
        </a>
    );
}
