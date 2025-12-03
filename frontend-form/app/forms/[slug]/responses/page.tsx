"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Loader2, FileText, Calendar } from "lucide-react";

export default function ResponsesPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug;
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState<any>(null);
    const [responses, setResponses] = useState<any[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const formRes = await axios.get(`http://127.0.0.1:8000/api/forms/${slug}`);
                setForm(formRes.data);
                const respRes = await axios.get(`http://127.0.0.1:8000/api/forms/${slug}/responses`);
                setResponses(respRes.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        if (slug) fetchData();
    }, [slug]);

    if (loading) return <div className="flex h-screen bg-zinc-950 items-center justify-center"><Loader2 className="animate-spin text-violet-500"/></div>;
    const questions = form?.form_fields || [];

    return (
        <div className="min-h-screen bg-zinc-950 text-white py-10 px-4">
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={() => router.push("/")} className="rounded-full border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-white">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-white">{form?.title}</h1>
                        <p className="text-zinc-400 text-sm flex items-center gap-2 mt-1">
                            <FileText className="h-3 w-3" /> {responses.length} Responden
                        </p>
                    </div>
                </div>
            </div>

            <Card className="overflow-hidden border-zinc-800 bg-zinc-900 shadow-lg">
                <div className="overflow-x-auto">
                    {responses.length === 0 ? (
                        <div className="text-center py-20 bg-zinc-900">
                            <div className="bg-zinc-950 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-zinc-800">
                                <FileText className="h-8 w-8 text-zinc-600" />
                            </div>
                            <h3 className="text-lg font-medium text-white">Belum ada jawaban</h3>
                            <p className="text-zinc-500 text-sm">Bagikan link form ini untuk mulai mendapatkan data.</p>
                        </div>
                    ) : (
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-zinc-400 uppercase bg-zinc-950/50 border-b border-zinc-800">
                                <tr>
                                    <th className="px-6 py-4 font-medium w-[50px]">#</th>
                                    <th className="px-6 py-4 font-medium flex items-center gap-2">
                                        <Calendar className="h-3 w-3" /> Tanggal
                                    </th>
                                    {questions.map((q: any, index: number) => (
                                        <th key={index} className="px-6 py-4 font-medium whitespace-nowrap text-white">
                                            {q.label}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                                {responses.map((res, index) => (
                                    <tr key={res.id} className="bg-zinc-900 hover:bg-zinc-800/50 transition-colors">
                                        <td className="px-6 py-4 text-zinc-500">
                                            {index + 1}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-zinc-300 whitespace-nowrap">
                                            {new Date(res.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        {questions.map((q: any, idx: number) => {
                                            const answerValue = res.answers[q.label];
                                            return (
                                                <td key={idx} className="px-6 py-4 text-zinc-300">
                                                    {answerValue ? <span className="line-clamp-2">{answerValue}</span> : <span className="text-zinc-600 italic">-</span>}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </Card>
        </div>
    );
}