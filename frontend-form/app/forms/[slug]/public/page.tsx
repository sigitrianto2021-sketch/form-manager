"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function PublicFormPage() {
    const params = useParams();
    const slug = params.slug;

    const [form, setForm] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [answers, setAnswers] = useState<Record<string, any>>({});

    useEffect(() => {
        const fetchForm = async () => {
            try {
                const res = await axios.get(`http://127.0.0.1:8000/api/forms/${slug}`);
                setForm(res.data);
            } catch (error) {
                toast.error("Form tidak ditemukan.");
            } finally {
                setLoading(false);
            }
        };
        if (slug) fetchForm();
    }, [slug]);

    const handleInputChange = (label: string, value: any) => {
        setAnswers({ ...answers, [label]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await axios.post(`http://127.0.0.1:8000/api/forms/${slug}/responses`, { answers: answers });
            setSuccess(true);
        } catch (error) {
            toast.error("Gagal mengirim jawaban.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="flex h-screen bg-zinc-950 items-center justify-center"><Loader2 className="animate-spin text-violet-500" /></div>;
    if (!form) return <div className="flex h-screen bg-zinc-950 items-center justify-center text-zinc-500">Form tidak ditemukan.</div>;

// ...
    if (success) {
        return (
            <div className="flex h-screen items-center justify-center bg-zinc-950 px-4">
                <Card className="max-w-md w-full text-center py-12 bg-zinc-900 border-zinc-800 text-white shadow-2xl">
                    <CardContent className="space-y-6">
                        <div className="bg-violet-900/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-violet-500/30">
                            <CheckCircle2 className="h-10 w-10 text-violet-400" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold tracking-tight text-white">Terima Kasih!</h2>
                            <p className="text-zinc-400 text-lg">Jawaban Anda telah kami terima.</p>
                        </div>
                        
                        {/* Tombol Isi Lagi SUDAH DIHAPUS. Cuma ada pesan. */}
                        <div className="pt-4">
                            <p className="text-xs text-zinc-600 uppercase tracking-widest">Form Manager App</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }
    // ...

    return (
        <div className="min-h-screen bg-zinc-950 py-10 px-4">
            <div className="max-w-2xl mx-auto space-y-6">
                <Card className="border-t-4 border-t-violet-500 bg-zinc-900 border-zinc-800 shadow-xl">
                    <CardHeader>
                        <CardTitle className="text-3xl text-white">{form.title}</CardTitle>
                        <CardDescription className="text-lg mt-2 text-zinc-400">{form.description}</CardDescription>
                    </CardHeader>
                </Card>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {form.form_fields?.map((field: any, index: number) => (
                        <Card key={index} className="bg-zinc-900 border-zinc-800 text-white shadow-md">
                            <CardContent className="pt-6 space-y-3">
                                <Label className="text-base font-medium text-zinc-200">
                                    {field.label} {field.required && <span className="text-red-400">*</span>}
                                </Label>

                                {field.type === 'textarea' ? (
                                    <Textarea 
                                        required={field.required}
                                        onChange={(e) => handleInputChange(field.label, e.target.value)}
                                        placeholder="Ketik jawabanmu..."
                                        className="bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-violet-600"
                                    />
                                ) : field.type === 'select' ? (
                                    <Select onValueChange={(val) => handleInputChange(field.label, val)} required={field.required}>
                                        <SelectTrigger className="bg-zinc-950 border-zinc-700 text-white focus:ring-violet-600">
                                            <SelectValue placeholder="Pilih salah satu" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                            {field.options?.map((opt: string, i: number) => (
                                                <SelectItem key={i} value={opt}>{opt}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                ) : (
                                    <Input 
                                        type={field.type}
                                        required={field.required}
                                        onChange={(e) => handleInputChange(field.label, e.target.value)}
                                        placeholder="Jawaban Anda"
                                        className="bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-violet-600"
                                    />
                                )}
                            </CardContent>
                        </Card>
                    ))}

                    <Button type="submit" className="w-full text-lg h-12 bg-white text-black hover:bg-zinc-200 font-bold" disabled={submitting}>
                        {submitting ? "Mengirim..." : "Kirim Jawaban"}
                    </Button>
                </form>
            </div>
        </div>
    );
}