import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, Frown } from 'lucide-react';

export default function LeaderboardRemovedPage() {
  return (
    <div className="flex items-center justify-center py-12 min-h-screen bg-neutral-950">
      <Card className="w-full max-w-lg text-center">
        <CardHeader className="items-center">
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                <Frown className="w-12 h-12 text-primary" />
            </div>
          <CardTitle className="font-headline mt-4 text-3xl font-bold">Halaman Tidak Relevan</CardTitle>
          <CardDescription className="text-lg font-semibold">
            Halaman ini tidak lagi digunakan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Seiring dengan perubahan fungsi aplikasi menjadi kotak aspirasi, halaman hasil suara ini telah dinonaktifkan.
          </p>
        </CardContent>
        <CardFooter className="flex justify-center">
            <Button asChild>
                <Link href="/">
                    <Home className="mr-2" />
                    Kembali ke Beranda
                </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
