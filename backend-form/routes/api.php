<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FormController;

// Route Public
Route::get('/forms', [FormController::class, 'index']); // List Form
Route::post('/forms', [FormController::class, 'store']); // Bikin Form
Route::get('/forms/{slug}', [FormController::class, 'show']); // Detail Form
Route::post('/forms/{slug}/responses', [FormController::class, 'submitResponse']); // Submit Jawaban
Route::put('/forms/{slug}', [FormController::class, 'update']);
Route::get('/forms/{slug}/responses', [FormController::class, 'getResponses']);
Route::delete('/forms/{slug}', [FormController::class, 'destroy']);