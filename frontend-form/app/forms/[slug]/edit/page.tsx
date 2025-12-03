"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, Save, ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function EditFormPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [fields, setFields] = useState<any[]>([]);

    useEffect(() => {
        const fetchForm = async () => {
            try {
                const res = await axios.get(`http://127.0.0.1:8000/api/forms/${slug}`);
                setTitle(res.data.title);
                setDescription(res.data.description || "");
                if (res.data.form_fields) setFields(res.data.form_fields);
            } catch (error) {
                toast.error("Gagal memuat form.");
            } finally {
                setLoading(false);
            }
        };
        if (slug) fetchForm();
    }, [slug]);

    const addField = () => setFields([...fields, { label: "Pertanyaan Baru", type: "text", required: false, options: [] }]);
    const removeField = (index: number) => { const n = [...fields]; n.splice(index, 1); setFields(n); };
    const updateField = (index: number, key: string, value: any) => { const n = [...fields]; n[index][key] = value; setFields(n); };

// 5. LOGIKA SIMPAN (SAVE) KE BACKEND
    const handleSave = async () => {
        // --- VALIDASI BARU DISINI ---
        if (fields.length === 0) {
            toast.error("Gagal Menyimpan", {
                description: "Form minimal harus memiliki 1 pertanyaan!",
                action: {
                    label: "Oke",
                    onClick: () => console.log("User mengerti"),
                },
            });
            return; // Stop proses, jangan lanjut ke axios
        }
        // ---------------------------

        setSaving(true);
        try {
            await axios.put(`http://127.0.0.1:8000/api/forms/${slug}`, { 
                title, 
                description, 
                fields 
            });
            toast.success("Berhasil disimpan!");
        } catch (error) {
            toast.error("Gagal menyimpan.");
        } finally {
            setSaving(false);
        }
    };
    if (loading) return <div className="flex h-screen bg-zinc-950 items-center justify-center"><Loader2 className="animate-spin text-violet-500" /></div>;

    return (
        <div className="min-h-screen bg-zinc-950 pb-20 text-white">
            {/* HEADER STICKY */}
            <div className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 p-4">
                <div className="container mx-auto max-w-3xl flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" onClick={() => router.push("/")} className="text-zinc-400 hover:text-white hover:bg-zinc-800">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                        <h1 className="text-xl font-bold hidden md:block">Edit Form</h1>
                    </div>
                    <Button onClick={handleSave} disabled={saving} className="bg-violet-600 hover:bg-violet-700 text-white">
                        {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        Simpan
                    </Button>
                </div>
            </div>

            <div className="container mx-auto max-w-3xl mt-10 space-y-6 px-4">
                {/* JUDUL */}
                <Card className="border-t-4 border-t-violet-500 bg-zinc-900 border-zinc-800 shadow-lg">
                    <CardContent className="pt-6 space-y-4">
                        <div className="space-y-2">
                            <Label className="text-zinc-400">Judul Form</Label>
                            <Input 
                                value={title} 
                                onChange={(e) => setTitle(e.target.value)}
                                className="text-2xl font-bold border-none bg-transparent p-0 shadow-none focus-visible:ring-0 text-white placeholder:text-zinc-600 border-b border-zinc-700 rounded-none focus:border-violet-500 transition-all h-auto"
                                placeholder="Judul Form"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-zinc-400">Deskripsi</Label>
                            <Textarea 
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="border-none bg-transparent p-0 shadow-none focus-visible:ring-0 text-zinc-300 placeholder:text-zinc-700 resize-none"
                                placeholder="Deskripsi form..."
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* LIST PERTANYAAN */}
                {fields.map((field, index) => (
                    <Card key={index} className="group border-zinc-800 bg-zinc-900 text-white hover:border-violet-500/50 transition-all shadow-md">
                        <CardContent className="pt-6 space-y-4">
                            <div className="flex gap-4 flex-col md:flex-row">
                                <div className="flex-1 space-y-2">
                                    <Label className="text-zinc-400">Pertanyaan</Label>
                                    <Input 
                                        value={field.label} 
                                        onChange={(e) => updateField(index, "label", e.target.value)}
                                        className="bg-zinc-950 border-zinc-700 text-white focus:border-violet-500 font-medium"
                                        placeholder="Tulis pertanyaan..."
                                    />
                                </div>
                                <div className="w-full md:w-[200px] space-y-2">
                                    <Label className="text-zinc-400">Tipe Jawaban</Label>
                                    <Select value={field.type} onValueChange={(val) => updateField(index, "type", val)}>
                                        <SelectTrigger className="bg-zinc-950 border-zinc-700 text-white">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                            <SelectItem value="text">Teks Singkat</SelectItem>
                                            <SelectItem value="textarea">Paragraf</SelectItem>
                                            <SelectItem value="number">Angka</SelectItem>
                                            <SelectItem value="date">Tanggal</SelectItem>
                                            <SelectItem value="select">Pilihan Ganda</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {field.type === 'select' && (
                                <div className="bg-zinc-950/50 p-4 rounded-md border border-zinc-800 border-l-4 border-l-violet-500">
                                    <Label className="text-xs font-bold text-violet-400 uppercase tracking-wider">Opsi (Pisahkan koma)</Label>
                                    <Input 
                                        className="mt-2 bg-zinc-900 border-zinc-700 text-white"
                                        placeholder="Contoh: Pria, Wanita"
                                        value={Array.isArray(field.options) ? field.options.join(", ") : field.options} 
                                        onChange={(e) => updateField(index, "options", e.target.value.split(",").map(s => s.trim()))}
                                    />
                                </div>
                            )}

                            <div className="flex justify-end items-center border-t border-zinc-800 pt-4 mt-4 gap-4">
                                <div className="flex items-center space-x-2">
                                    <input 
                                        id={`req-${index}`} type="checkbox" checked={field.required}
                                        onChange={(e) => updateField(index, "required", e.target.checked)}
                                        className="h-4 w-4 rounded border-zinc-600 bg-zinc-800 text-violet-600 focus:ring-violet-600"
                                    />
                                    <Label htmlFor={`req-${index}`} className="text-zinc-400 cursor-pointer">Wajib Diisi</Label>
                                </div>
                                <div className="h-6 w-[1px] bg-zinc-800"></div>
                                <Button variant="ghost" size="sm" onClick={() => removeField(index)} className="text-red-400 hover:text-red-300 hover:bg-red-900/20">
                                    <Trash2 className="h-4 w-4 mr-2" /> Hapus
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                <Button variant="outline" className="w-full py-8 border-dashed border-2 border-zinc-700 text-zinc-500 hover:border-violet-500 hover:text-violet-400 hover:bg-zinc-900/50" onClick={addField}>
                    <Plus className="mr-2 h-5 w-5" /> Tambah Pertanyaan Baru
                </Button>
            </div>
        </div>
    );
}