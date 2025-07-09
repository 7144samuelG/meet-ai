import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardNavBar } from "@/modules/dashboard/components/dashboard-navbar";
import { DashboardSideBar } from "@/modules/dashboard/components/dashboard-sidebar";

interface Props{
    children:React.ReactNode;
};
const Layout=({children}:Props)=>{
    return(
        <SidebarProvider>
            <DashboardSideBar/>
            <main className="flex flex-col h-screen w-screen bg-muted">
                <DashboardNavBar/>
            {
                children
            }
            </main>
        </SidebarProvider>
    )
};
export default Layout;