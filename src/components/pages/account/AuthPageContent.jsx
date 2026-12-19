'use client'

import { useSearchParams } from "next/navigation";
import LoginSection from "@/components/pages/account/LoginSection";
import RegisterSection from "@/components/pages/account/RegisterSection";

export default function AuthPageContent() {
    const searchParams = useSearchParams()

    const mode = searchParams.get("mode")

    return mode === "register" ? (
        <RegisterSection />
    ) : (
        <LoginSection />
    )
}
