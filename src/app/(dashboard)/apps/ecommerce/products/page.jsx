import ProductsHeader from "@/components/apps/ecommerce/ProductsHeader";
import ProductsStats from "@/components/apps/ecommerce/ProductsStats";
import ProductsSection from "@/components/apps/ecommerce/ProductsSection";
import ProductsInsights from "@/components/apps/ecommerce/ProductsInsights";

export default function ProductsPage() {
    return (
        <>
            <ProductsHeader />

            <ProductsStats />

            <ProductsSection />

            <ProductsInsights />
        </>
    );
}
