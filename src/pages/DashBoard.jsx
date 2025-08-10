import Chat from "@/components/chat";
import Sidebar from "@/components/sidebar";
import { AspectRatio } from "@/components/ui/aspect-ratio"





function DashBoard() {
    return (
        <AspectRatio ratio={12 / 5}>
            <div className="flex h-2/3 w-3/4 m-3 border-2 border-solid ">
                <Sidebar />
                
                <Chat />
            </div>
        </AspectRatio>
    )
}

export default DashBoard