"use client"
import React, { useMemo } from 'react'
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode } from "react";

function ConvexClientProvider({children}) {
    const convex = useMemo(() => {
        const url = process.env.NEXT_PUBLIC_CONVEX_URL;
        if (!url) {
            throw new Error('NEXT_PUBLIC_CONVEX_URL environment variable is not set');
        }
        return new ConvexReactClient(url);
    }, []);

  return (
    <ConvexProvider client={convex}>{children}</ConvexProvider>
  )
}

export default ConvexClientProvider