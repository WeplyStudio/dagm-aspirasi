
"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquarePlus, Send, ChevronRight, HelpCircle, Instagram, Twitter, Facebook } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { submitAspiration } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ConfettiCelebration } from '@/components/confetti-celebration';
import Link from 'next/link';

const FAQS = [
  { q: "Apakah aspirasi saya akan bersifat anonim?", a: "Ya, Anda bisa mengirimkan aspirasi secara anonim. Mengisi nama dan kelas bersifat opsional dan hanya digunakan untuk konteks jika diperlukan." },
  { q: "Siapa yang akan melihat aspirasi saya?", a: "Aspirasi yang masuk akan ditinjau oleh pengurus DAGM yang berwenang melalui dasbor admin yang aman." },
  { q: "Bisakah saya mengirim lebih dari satu aspirasi?", a: "Tentu saja! Anda bisa mengirimkan aspirasi sebanyak yang Anda perlukan. Setiap aspirasi akan tercatat sebagai masukan yang terpisah." },
  { q: "Untuk apa aspirasi ini digunakan?", a: "Semua aspirasi yang terkumpul akan menjadi bahan evaluasi dan pertimbangan dalam menentukan arah kebijakan dan program kerja DAGM ke depan." }
];

const aspirationSchema = z.object({
  name: z.string().optional(),
  className: z.string().optional(),
  aspiration: z.string().min(10, 'Aspirasi minimal 10 karakter.'),
});

type AspirationFormValues = z.infer<typeof aspirationSchema>;


const Badge = ({ children, className }: {children: React.ReactNode, className?: string}) => (
  <div className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border ${className}`}>
    {children}
  </div>
);

const SectionHeader = ({ title, subtitle }: {title: string, subtitle: string}) => (
  <div className="text-center mb-16 space-y-2">
    <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
    <p className="text-neutral-400">{subtitle}</p>
  </div>
);

export default function Home() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const form = useForm<AspirationFormValues>({
    resolver: zodResolver(aspirationSchema),
    defaultValues: {
      name: "",
      className: "",
      aspiration: "",
    },
  });

  const confirmSubmit = async (data: AspirationFormValues) => {
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('name', data.name || '');
    formData.append('className', data.className || '');
    formData.append('aspiration', data.aspiration);
    
    const result = await submitAspiration(formData);

    if (result.success) {
        setShowConfetti(true);
        form.reset();
        toast({
            title: "Aspirasi Berhasil Dikirim!",
            description: "Terima kasih atas masukan Anda.",
            className: "bg-green-500 text-white"
        });
    } else {
        toast({
            variant: "destructive",
            title: "Gagal Mengirim Aspirasi",
            description: result.message || "Terjadi kesalahan yang tidak diketahui.",
        });
    }
    setIsSubmitting(false);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  if (showConfetti) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center py-20 bg-neutral-950">
            <ConfettiCelebration />
            <h2 className="text-4xl font-headline font-bold text-white">Terima Kasih!</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-md mx-auto">Suara Anda sangat berarti untuk kemajuan komunitas kita. Aspirasi Anda telah berhasil direkam.</p>
            <Button onClick={() => setShowConfetti(false)} className="mt-8">
                <MessageSquarePlus className="mr-2" />
                Kirim Aspirasi Lain
            </Button>
        </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-['Plus_Jakarta_Sans'] selection:bg-blue-500/30 overflow-x-hidden relative">

      <div className="absolute inset-0 h-full w-full bg-neutral-950 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent pointer-events-none"></div>

      <nav className="relative z-40 border-b border-white/5 backdrop-blur-md bg-neutral-950/50 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 cursor-pointer">
            <span className="font-bold text-lg tracking-tight text-white">Kotak Aspirasi DAGM</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
            <Link href="/admin" className="hover:text-white transition-colors">Dasbor Admin</Link>
            <button onClick={() => scrollToSection('faq')} className="hover:text-white transition-colors">FAQ</button>
          </div>
        </div>
      </nav>

      <section id="form-aspirasi" className="relative z-10 pt-20 pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 mb-6 inline-block">
              Untuk DAGM yang Lebih Baik
            </Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              Tuangkan Aspirasi, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
                Wujudkan Perubahan.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              Punya ide, kritik, atau saran? Sampaikan di sini. Setiap masukan Anda sangat berharga untuk kemajuan komunitas kita.
            </p>
          </motion.div>
        </div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-16 max-w-2xl mx-auto"
        >
            <div className="bg-neutral-900 border border-white/10 rounded-2xl p-8 shadow-2xl shadow-black/20">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(confirmSubmit)} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nama (Opsional)</FormLabel>
                                    <FormControl><Input placeholder="Nama Anda" {...field} /></FormControl>
                                </FormItem>
                            )} />
                             <FormField control={form.control} name="className" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Kelas (Opsional)</FormLabel>
                                    <FormControl><Input placeholder="cth: XII IPA 1" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </div>

                        <FormField control={form.control} name="aspiration" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Aspirasi Anda</FormLabel>
                                <FormControl><Textarea placeholder="Tuliskan ide, saran, atau kritik membangun di sini..." rows={5} {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />

                        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                            {isSubmitting ? 'Mengirim...' : 'Kirim Aspirasi'}
                            <Send size={18} />
                        </Button>
                    </form>
                </Form>
            </div>
        </motion.div>
      </section>

      <section id="faq" className="relative z-10 py-24 px-6 bg-neutral-900/30 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
           <SectionHeader title="Pertanyaan Umum (FAQ)" subtitle="Masih bingung? Cek jawaban di bawah ini." />

           <div className="space-y-4">
             {FAQS.map((faq, idx) => (
               <motion.div
                 key={idx}
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 viewport={{ once: true }}
                 className="p-6 rounded-2xl bg-neutral-900 border border-white/5 hover:border-white/10 transition-colors"
               >
                 <h4 className="flex items-start gap-3 text-lg font-semibold text-white mb-2">
                   <HelpCircle className="text-purple-500 shrink-0 mt-1" size={20} />
                   {faq.q}
                 </h4>
                 <p className="text-neutral-400 text-sm ml-8 leading-relaxed">
                   {faq.a}
                 </p>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const Footer = () => {
    return (
        <footer className="relative z-10 pt-20 pb-10 border-t border-white/10 bg-neutral-950 text-sm">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 mb-16">
                    <div className="space-y-4">
                        <a href="/" className="flex items-center gap-2 cursor-pointer">
                            <span className="font-bold text-xl text-white tracking-tight">Kotak Aspirasi DAGM</span>
                        </a>
                        <p className="text-neutral-400 leading-relaxed max-w-sm">
                            Platform untuk menyalurkan suara dan ide demi kemajuan Komunitas Aspirasi Generasi Muda.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 hover:bg-blue-600 hover:text-white transition-all border border-white/5 hover:border-blue-500/50">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 hover:bg-blue-400 hover:text-white transition-all border border-white/5 hover:border-blue-400/50">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 hover:bg-blue-700 hover:text-white transition-all border border-white/5 hover:border-blue-700/50">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6 text-lg">Menu</h4>
                        <ul className="space-y-4 text-neutral-400">
                            <li><Link href="/" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Kirim Aspirasi</Link></li>
                            <li><Link href="/admin" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Dasbor Admin</Link></li>
                            <li><Link href="/#faq" className="hover:text-blue-400 transition-colors flex items-center gap-2"><ChevronRight size={14} /> FAQ</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-500">
                    <p>© 2024 Pengurus DAGM. All rights reserved.</p>
                    <div className="flex flex-wrap justify-center items-center gap-6 text-xs font-medium uppercase tracking-wider">
                        <span className="flex items-center gap-1 normal-case tracking-normal border-l border-white/10 pl-6">
                            Made with <span className="text-red-500 animate-pulse">♥</span> by Tim Media dan Kreatif
                        </span>
                    </div>
                </div>
            </div>
      </footer>
    )
}
