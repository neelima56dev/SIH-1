'use client';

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

const pastQueries = [
  {
    id: 1,
    query: 'What is the best fertilizer for rice crops?',
    answer:
      'For rice crops, a balanced NPK fertilizer is recommended. The ideal ratio is...',
    date: '2024-07-28',
  },
  {
    id: 2,
    query: 'How to deal with aphids on my coconut trees?',
    answer:
      'You can use a neem oil solution or introduce ladybugs as a natural predator...',
    date: '2024-07-27',
  },
];

export default function HistoryPage() {
  return (
    <SidebarProvider>
      <Sidebar></Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-screen">
          <Header />
          <main className="flex-1 p-4 md:p-6 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Query History</h2>
              <div className="space-y-4">
                {pastQueries.map((item) => (
                  <Card key={item.id}>
                    <CardHeader>
                      <CardTitle>{item.query}</CardTitle>
                      <CardDescription>{item.date}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {item.answer}
                      </p>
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
