
import { Header } from '@/components/header';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { User, MapPin, Wheat } from 'lucide-react';

export default function ProfilePage() {
  return (
    <SidebarProvider>
      <Sidebar></Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-screen">
          <Header />
          <main className="flex-1 p-4 md:p-6 overflow-y-auto bg-no-repeat bg-cover bg-center" style={{backgroundImage: "url('/background-watermark.png')"}}>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4 text-primary">My Profile</h2>
              <Card className="shadow-lg rounded-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                    <span className="text-2xl">Farmer John</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                       <MapPin className="w-5 h-5 text-muted-foreground" />
                       Location
                    </h3>
                    <p className="text-muted-foreground ml-7">Kerala, India</p>
                  </div>
                   <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2">
                       <Wheat className="w-5 h-5 text-muted-foreground" />
                       Crops
                    </h3>
                    <p className="text-muted-foreground ml-7">Rice, Coconut, Spices</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
