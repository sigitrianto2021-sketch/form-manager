"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Loader2, Edit, ExternalLink, Users, Trash2 } from "lucide-react"; // Import Trash2
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner"; // Buat notifikasi

interface Form {
  id: number;
  title: string;
  slug: string;
  description: string;
  created_at: string;
}

export default function Home() {
  const [forms, setForms] = useState<Form[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchForms = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/forms");
      setForms(response.data);
    } catch (error) {
      console.error("Gagal ambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  // FUNGSI HAPUS FORM
  const handleDelete = async (slug: string) => {
    // Konfirmasi manual (Simple aja)
    if (!confirm("Yakin mau menghapus form ini? Data responden akan hilang permanen!")) return;

    try {
        await axios.delete(`http://127.0.0.1:8000/api/forms/${slug}`);
        // Hapus dari state biar langsung hilang tanpa refresh
        setForms(forms.filter(f => f.slug !== slug));
        toast.success("Form berhasil dihapus.");
    } catch (error) {
        toast.error("Gagal menghapus form.");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* HEADER */}
      <div className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-10">
        <div className="container mx-auto py-6 px-4 flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">Form Manager</h1>
                <p className="text-zinc-400 text-sm">Dashboard kontrol survei Anda.</p>
            </div>
            <Button asChild className="bg-violet-600 hover:bg-violet-700 text-white rounded-full px-6 shadow-md shadow-violet-900/20 transition-all">
                <Link href="/forms/create">
                    <Plus className="mr-2 h-4 w-4" /> Form Baru
                </Link>
            </Button>
        </div>
      </div>

      <div className="container mx-auto py-10 px-4">
        {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="h-10 w-10 animate-spin text-violet-500" />
                <p className="text-zinc-500 text-sm">Memuat data...</p>
            </div>
        ) : forms.length === 0 ? (
            <div className="text-center py-24 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/30">
                <div className="bg-zinc-900 p-4 rounded-full w-fit mx-auto mb-4 border border-zinc-800">
                    <Plus className="h-6 w-6 text-zinc-500" />
                </div>
                <h3 className="text-lg font-medium text-white">Belum ada form</h3>
                <p className="text-zinc-500 text-sm mb-6 max-w-sm mx-auto">
                    Mulai kumpulkan data dengan membuat form pertama Anda.
                </p>
                <Button variant="outline" asChild className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white">
                    <Link href="/forms/create">Buat Form Pertama</Link>
                </Button>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form) => (
                <Card key={form.id} className="group hover:border-violet-500/50 transition-all duration-300 border-zinc-800 bg-zinc-900 text-zinc-100 flex flex-col justify-between shadow-lg shadow-black/40 relative">
                
                {/* TOMBOL HAPUS (POJOK KANAN ATAS) */}
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-2 right-2 h-8 w-8 text-zinc-600 hover:text-red-500 hover:bg-zinc-950/50 rounded-full"
                    onClick={() => handleDelete(form.slug)}
                    title="Hapus Form"
                >
                    <Trash2 className="h-4 w-4" />
                </Button>

                <CardHeader className="pb-3 pr-10"> {/* pr-10 biar judul gak nabrak tombol hapus */}
                    <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline" className="border-zinc-700 text-zinc-400 font-normal">
                            Active
                        </Badge>
                        <span className="text-xs text-zinc-500 font-mono mt-1">
                            {new Date(form.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                        </span>
                    </div>
                    <CardTitle className="text-lg font-bold text-white truncate" title={form.title}>
                        {form.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 text-zinc-400 min-h-[40px] text-sm mt-1">
                        {form.description || "Tidak ada deskripsi."}
                    </CardDescription>
                </CardHeader>

                <CardFooter className="pt-0 p-4 flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3 w-full">
                        <Button variant="outline" size="sm" className="w-full border-zinc-700 bg-zinc-950 text-zinc-300 hover:bg-zinc-800 hover:text-white hover:border-zinc-600" asChild>
                            <Link href={`/forms/${form.slug}/edit`}>
                                <Edit className="h-3.5 w-3.5 mr-2" /> Edit
                            </Link>
                        </Button>
                        <Button variant="outline" size="sm" className="w-full border-zinc-700 bg-zinc-950 text-zinc-300 hover:bg-zinc-800 hover:text-white hover:border-zinc-600" asChild>
                            <Link href={`/forms/${form.slug}/responses`}>
                                <Users className="h-3.5 w-3.5 mr-2" /> Responden
                            </Link>
                        </Button>
                    </div>

                    <Button size="sm" className="w-full bg-white text-black hover:bg-zinc-200 font-bold" asChild>
                        <Link href={`/forms/${form.slug}/public`} target="_blank">
                            Lihat Form Public <ExternalLink className="h-3.5 w-3.5 ml-2 opacity-70" />
                        </Link>
                    </Button>
                </CardFooter>

                </Card>
            ))}
            </div>
        )}
      </div>
    </div>
  );
}