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
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const escalatedQueries = [
  {
    id: 1,
    query: 'My crops are dying and I don\'t know why. I have attached an image.',
    user: 'Farmer John',
    date: '2024-07-29',
  },
];

export default function AdminPage() {
  return (
    <SidebarProvider>
      <Sidebar></Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-screen">
          <Header />
          <main className="flex-1 p-4 md:p-6 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
              <h3 className="text-lg font-semibold mb-2">Escalated Queries</h3>
              <div className="space-y-4">
                {escalatedQueries.map((item) => (
                  <Card key={item.id}>
                    <CardHeader>
                      <CardTitle>Query from {item.user}</CardTitle>
                      <CardDescription>{item.date}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4">{item.query}</p>
                      <Button>Respond</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
