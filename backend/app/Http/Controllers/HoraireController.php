<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoraireController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Liste des horaires
        return response()->json(\App\Models\Horaire::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'nom' => 'required|string',
            'heure' => 'required|string',
        ]);
        $horaire = \App\Models\Horaire::create($data);
        return response()->json($horaire, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $horaire = \App\Models\Horaire::find($id);
        if (!$horaire) {
            return response()->json(['message' => 'Horaire non trouvé'], 404);
        }
        return response()->json($horaire);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $horaire = \App\Models\Horaire::find($id);
        if (!$horaire) {
            return response()->json(['message' => 'Horaire non trouvé'], 404);
        }
        $data = $request->validate([
            'nom' => 'sometimes|required|string',
            'heure' => 'sometimes|required|string',
        ]);
        $horaire->update($data);
        return response()->json($horaire);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $horaire = \App\Models\Horaire::find($id);
        if (!$horaire) {
            return response()->json(['message' => 'Horaire non trouvé'], 404);
        }
        $horaire->delete();
        return response()->json(['message' => 'Horaire supprimé']);
    }
}
