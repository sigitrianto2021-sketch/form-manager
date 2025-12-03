"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, ArrowLeft } from "lucide-react";

export default function CreateFormPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: "", description: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const slug = formData.title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");

    try {
      await axios.post("http://127.0.0.1:8000/api/forms", {
        title: formData.title,
        slug: slug,
        description: formData.description,
        fields: []
      });
      toast.success("Form berhasil dibuat!");
      router.push(`/forms/${slug}/edit`); 
    } catch (error: any) {
      toast.error("Gagal membuat form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <Card className="w-[500px] border-zinc-800 bg-zinc-900 text-white shadow-2xl shadow-black/50">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8 text-zinc-400 hover:text-white hover:bg-zinc-800">
                <ArrowLeft className="h-4 w-4" />
            </Button>
            <CardTitle className="text-xl">Buat Form Baru</CardTitle>
          </div>
          <CardDescription className="text-zinc-400">Berikan judul dan deskripsi untuk form kamu.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-zinc-300">Judul Form</Label>
              <Input
                id="title"
                placeholder="Contoh: Absensi Karyawan"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-violet-600"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description" className="text-zinc-300">Deskripsi</Label>
              <Textarea
                id="description"
                placeholder="Deskripsi singkat..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-violet-600 resize-none"
              />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={loading} className="bg-violet-600 hover:bg-violet-700 text-white w-full font-semibold">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Buat Form"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}