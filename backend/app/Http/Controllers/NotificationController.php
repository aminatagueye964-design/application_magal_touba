<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function index()
    {
        // Retourner la liste des notifications (exemple statique)
        return response()->json([
            ['id' => 1, 'message' => 'Bienvenue au Magal de Touba !'],
            ['id' => 2, 'message' => 'Nouveau point d’intérêt ajouté.'],
        ]);
    }

    public function store(Request $request)
    {
        // Simuler l’envoi d’une notification
        $data = $request->validate([
            'message' => 'required|string',
        ]);
        // Ici, on pourrait sauvegarder la notification ou la diffuser
        return response()->json([
            'status' => 'Notification envoyée',
            'data' => $data
        ], 201);
    }
}
