<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Form extends Model
{
    use HasFactory;
    
    // Pastikan ini 'title', bukan 'name'
    protected $fillable = ['title', 'slug', 'description', 'is_published'];

    // INI KUNCINYA: Fungsi ini WAJIB ADA dan namanya harus 'formFields'
    // (sesuai panggilan di Controller: with('formFields'))
    public function formFields()
    {
        return $this->hasMany(FormField::class); 
    }
    
    public function responses()
    {
        return $this->hasMany(Response::class);
    }
}