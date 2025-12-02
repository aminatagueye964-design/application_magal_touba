<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


use App\Http\Controllers\PelerinController;
use App\Http\Controllers\HoraireController;
use App\Http\Controllers\PointController;
use App\Http\Controllers\NotificationController;

// Inscription des pèlerins (CRUD complet)
Route::apiResource('pelerins', PelerinController::class);

// Consultation et gestion des horaires (CRUD complet)
Route::apiResource('horaires', HoraireController::class);

// Gestion des points d’intérêt (CRUD complet)
Route::apiResource('points', PointController::class);

// Notifications
Route::get('notifications', [NotificationController::class, 'index']);
Route::post('notifications', [NotificationController::class, 'store']);
