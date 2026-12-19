import Box from "@mui/material/Box";
import PageHeader from "@/components/dashboard/PageHeader";
import OrdersStats from "@/components/apps/ecommerce/orders/OrdersStats";
import OrdersTable from "@/components/apps/ecommerce/orders/OrdersTable";
import OrdersOverview from "@/components/apps/ecommerce/orders/OrdersOverview";

export default function OrdersPage() {
    return (
        <Box sx={{ pb: 5 }}>
            <PageHeader
                title="Orders"
                description="Manage and track all customer orders."
                actions="orders"
                breadcrumbItems={["Apps", "eCommerce", "Orders"]}
            />

            <OrdersStats />

            <OrdersTable />

            <OrdersOverview />
        </Box>
    );
}
