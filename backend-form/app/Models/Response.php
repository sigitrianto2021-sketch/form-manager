<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Response extends Model
{
    use HasFactory;
    protected $guarded = ['id'];

    // Penting: Biar kolom 'answers' otomatis dianggap Array/JSON, bukan string biasa
    protected $casts = [
        'answers' => 'array',
    ];

    public function form()
    {
        return $this->belongsTo(Form::class);
    }
}