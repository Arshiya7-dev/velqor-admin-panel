import { Suspense } from "react";
import AuthPageContent from "@/components/pages/account/AuthPageContent";

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <AuthPageContent />
    </Suspense>
  );
}
