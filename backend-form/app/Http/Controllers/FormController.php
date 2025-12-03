<?php

namespace App\Http\Controllers;

use App\Models\Form;
use Illuminate\Http\Request;

class FormController extends Controller
{
    // 1. GET /api/forms -> List semua form
    public function index()
    {
        return response()->json(Form::orderBy('created_at', 'desc')->get());
    }

    // 2. POST /api/forms -> Bikin form baru
    public function store(Request $request)
    {
        // Validasi
        $validated = $request->validate([
            'title' => 'required',
            'slug' => 'required|unique:forms,slug',
            'fields' => 'present|array',
        ]);

        // Simpan Form Utama
        $form = Form::create([
            'title' => $validated['title'],
            'slug' => $validated['slug'],
            'description' => $request->description,
        ]);

        // Simpan Fields (Pertanyaan)
        if (!empty($request->fields)) {
            foreach ($request->fields as $field) {
                $form->formFields()->create([
                    'label' => $field['label'],
                    'type' => $field['type'],
                    'options' => $field['options'] ?? [],
                    'required' => $field['required'] ?? false,
                ]);
            }
        }

        return response()->json([
            'message' => 'Form created successfully',
            'form' => $form,
        ]);
    }

    // 3. GET /api/forms/{slug} -> Nampilin detail form + pertanyaan (INI YANG TADI HILANG)
    public function show($slug)
    {
        // 'with' ini fungsinya buat loading relasi formFields sekaligus
        $form = Form::where('slug', $slug)->with('formFields')->first();

        if (!$form) {
            return response()->json(['message' => 'Form not found'], 404);
        }

        return response()->json($form);
    }

    // 4. POST /api/forms/{slug}/responses -> User submit jawaban
    public function submitResponse(Request $request, $slug)
    {
        $form = Form::where('slug', $slug)->first();

        if (!$form) {
            return response()->json(['message' => 'Form not found'], 404);
        }

        $request->validate([
            'answers' => 'required|array',
        ]);

        $form->responses()->create([
            'answers' => $request->answers,
        ]);

        return response()->json(['message' => 'Response submitted successfully']);
    }

    // ... (fungsi show yang tadi)

    // 5. PUT /api/forms/{slug} -> Update Form & Pertanyaan
    public function update(Request $request, $slug)
    {
        $form = Form::where('slug', $slug)->first();

        if (!$form) {
            return response()->json(['message' => 'Form not found'], 404);
        }

        // Validasi input
        $validated = $request->validate([
            'title' => 'required',
            'description' => 'nullable',
            'fields' => 'present|array', // Wajib kirim array fields (walau kosong)
        ]);

        // 1. Update Judul & Deskripsi Form
        $form->update([
            'title' => $validated['title'],
            'description' => $request->description,
        ]);

        // 2. Hapus semua pertanyaan lama (Reset total)
        $form->formFields()->delete();

        // 3. Masukkan pertanyaan baru dari Frontend
        foreach ($request->fields as $field) {
            $form->formFields()->create([
                'label' => $field['label'],
                'type' => $field['type'],
                'options' => $field['options'] ?? [],
                'required' => $field['required'] ?? false,
            ]);
        }

        return response()->json([
            'message' => 'Form updated successfully',
            'form' => $form->load('formFields')
        ]);
    }

    public function getResponses($slug)
    {
        $form = Form::where('slug', $slug)->first();

        if (!$form) {
            return response()->json(['message' => 'Form not found'], 404);
        }

        // Ambil respon, urutkan dari yang terbaru
        $responses = $form->responses()->orderBy('created_at', 'desc')->get();

        return response()->json($responses);
    }
    // 7. DELETE /api/forms/{slug} -> Hapus Form
    public function destroy($slug)
    {
        $form = Form::where('slug', $slug)->first();

        if (!$form) {
            return response()->json(['message' => 'Form not found'], 404);
        }

        $form->delete(); // Hapus form (pertanyaan & jawaban ikut terhapus otomatis)

        return response()->json(['message' => 'Form deleted successfully']);
    }
}