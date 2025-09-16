'use client';

import { useState, useEffect } from 'react';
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
import { type Conversation } from '@/lib/types';
import { format } from 'date-fns';

export default function HistoryPage() {
  const [pastQueries, setPastQueries] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('krishi-history');
      if (storedHistory) {
        setPastQueries(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Could not retrieve history:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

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
                {isLoading ? (
                  <p>Loading history...</p>
                ) : pastQueries.length === 0 ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>No History Found</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>You haven't asked any questions yet. Go to the "Ask Query" page to start.</p>
                    </CardContent>
                  </Card>
                ) : (
                  pastQueries.map((item) => (
                    <Card key={item.id}>
                      <CardHeader>
                        <CardTitle>{item.query}</CardTitle>
                        <CardDescription>
                          {format(new Date(item.date), 'PPP p')}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          {item.answer}
                        </p>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
