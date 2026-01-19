"use client";

import { useState } from "react";
import type { Aspiration } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { motion } from "framer-motion";
import { LayoutDashboard, LogOut, MessageSquare, Menu, Search, RefreshCw, AlertTriangle } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { resetAllData } from "@/lib/actions";

interface AdminDashboardProps {
    initialAspirations: Aspiration[];
    onLogout: () => void;
    onRefresh: () => void;
    isRefreshing: boolean;
}

const StatCard = ({ label, value, icon } : { label: string, value: string, icon: React.ReactNode }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-neutral-900 border border-white/5 hover:border-white/10 transition-colors relative overflow-hidden group"
    >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
            {icon}
        </div>
        <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                {icon}
            </div>
            <span className="text-sm font-medium text-neutral-400">{label}</span>
        </div>
        <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
    </motion.div>
);


const SidebarContent = ({ onLogout }: { onLogout: () => void }) => (
    <>
        <div className="h-16 flex items-center gap-3 px-6 border-b border-white/5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">A</div>
            <span className="font-bold text-lg text-white tracking-tight">Admin Panel</span>
        </div>

        <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider px-2 mb-2">Menu Utama</div>
            <button
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group bg-blue-600/10 text-blue-400 border border-blue-600/20`}
            >
                <LayoutDashboard size={18} />
                <span className="font-medium">Aspirasi</span>
                <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400" />
            </button>
        </div>

        <div className="p-4 border-t border-white/5">
            <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors">
                <LogOut size={18} />
                <span className="font-medium">Logout</span>
            </button>
        </div>
    </>
);


export function AdminDashboard({
    initialAspirations,
    onLogout,
    onRefresh,
    isRefreshing,
}: AdminDashboardProps) {
  const { toast } = useToast();
  const [aspirations] = useState<Aspiration[]>(initialAspirations);

  const handleResetData = async () => {
    const result = await resetAllData();
    if (result.success) {
        toast({ title: "Semua data aspirasi berhasil dihapus." });
        onRefresh();
    } else {
        toast({ variant: "destructive", title: "Gagal mereset data", description: result.message });
    }
  }

  return (
    <div className="flex min-h-screen bg-neutral-950 text-neutral-200 font-['Plus_Jakarta_Sans'] selection:bg-blue-500/30 overflow-hidden">
        <div className="fixed inset-0 h-full w-full z-0 bg-neutral-950 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <aside className="w-64 border-r border-white/5 bg-neutral-950/50 backdrop-blur-xl z-20 flex-col relative hidden md:flex">
            <SidebarContent onLogout={onLogout} />
        </aside>

        <main className="flex-1 flex flex-col relative z-10 h-screen overflow-hidden">
            <header className="h-16 border-b border-white/5 bg-neutral-950/50 backdrop-blur-md flex items-center justify-between px-4 md:px-8 shrink-0">
                 <div className="flex items-center gap-2">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu />
                                <span className="sr-only">Buka Menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="p-0 w-64 bg-neutral-950/95 backdrop-blur-xl border-r-white/5 flex flex-col">
                            <SheetTitle className="sr-only">Menu Sidebar</SheetTitle>
                            <SidebarContent onLogout={onLogout} />
                        </SheetContent>
                    </Sheet>
                    <div className="text-sm text-neutral-400 hidden md:flex items-center gap-2">
                         <span>Dashboard</span>
                        <span className="text-neutral-600">/</span>
                        <span className="text-white capitalize">Aspirasi</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                     <div className="relative hidden md:block">
                        <input type="text" placeholder="Cari aspirasi..." className="bg-neutral-900 border border-white/10 rounded-full pl-10 pr-4 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors w-64"/>
                        <Search className="absolute left-3.5 top-2 text-neutral-500" size={14} />
                    </div>
                    <Button onClick={onRefresh} variant="outline" size="icon" disabled={isRefreshing}>
                        <RefreshCw className={isRefreshing ? 'animate-spin' : ''} />
                    </Button>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 border border-white/10"></div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-7xl mx-auto space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Kotak Suara Aspirasi</h1>
                        <p className="text-neutral-400">Berikut adalah daftar aspirasi yang telah dikirimkan oleh komunitas.</p>
                    </div>

                     <StatCard label="Total Aspirasi Masuk" value={String(aspirations.length)} icon={<MessageSquare size={20} className="text-blue-400" />} />
                    
                    <Card className="bg-neutral-900 border border-white/5">
                        <CardHeader className="flex-row items-center justify-between">
                            <div>
                                <CardTitle>Daftar Aspirasi</CardTitle>
                                <CardDescription>Menampilkan {aspirations.length} aspirasi terbaru.</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                             <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="border-b-white/10 hover:bg-neutral-900">
                                            <TableHead className="w-[150px]">Tanggal</TableHead>
                                            <TableHead className="w-[150px]">Nama</TableHead>
                                            <TableHead className="w-[120px]">Kelas</TableHead>
                                            <TableHead>Isi Aspirasi</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {aspirations.map((item) => (
                                            <TableRow key={item.id} className="border-b-white/5 hover:bg-neutral-800/50">
                                                <TableCell className="text-neutral-400">{format(new Date(item.createdAt), 'dd MMM yyyy, HH:mm', { locale: id })}</TableCell>
                                                <TableCell className="font-medium">{item.name}</TableCell>
                                                <TableCell>{item.className}</TableCell>
                                                <TableCell className="whitespace-pre-wrap">{item.aspiration}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                 {aspirations.length === 0 && (
                                    <div className="text-center p-12 text-neutral-500">
                                        Belum ada aspirasi yang masuk.
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-destructive/30 bg-destructive/5">
                        <CardHeader>
                            <CardTitle className="text-red-400 flex items-center gap-2"><AlertTriangle /> Zona Berbahaya</CardTitle>
                            <CardDescription className="text-red-400/70">Tindakan di bawah ini tidak dapat diurungkan.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg bg-red-900/20 border border-red-500/20">
                                <div>
                                     <h4 className="font-semibold text-white">Reset Semua Data Aspirasi</h4>
                                    <p className="text-sm text-red-400/70 max-w-lg">Aksi ini akan menghapus SEMUA aspirasi yang telah masuk. Gunakan dengan hati-hati.</p>
                                </div>
                                 <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="destructive" className="mt-4 sm:mt-0 shrink-0">Reset Semua Data</Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>ANDA SANGAT YAKIN?</AlertDialogTitle>
                                            <AlertDialogDescription>Tindakan ini akan menghapus SELURUH data aspirasi. Data tidak dapat dipulihkan.</AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Batal</AlertDialogCancel>
                                            <AlertDialogAction onClick={handleResetData} className="bg-destructive hover:bg-destructive/90">Ya, Hapus Semua Data</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    </div>
  );
}
