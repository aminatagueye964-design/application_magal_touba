<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PointController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Liste des points d'intérêt
        return response()->json(\App\Models\Point::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'nom' => 'required|string',
            'categorie' => 'required|string',
            'description' => 'nullable|string',
        ]);
        $point = \App\Models\Point::create($data);
        return response()->json($point, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $point = \App\Models\Point::find($id);
        if (!$point) {
            return response()->json(['message' => 'Point d\'intérêt non trouvé'], 404);
        }
        return response()->json($point);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $point = \App\Models\Point::find($id);
        if (!$point) {
            return response()->json(['message' => 'Point d\'intérêt non trouvé'], 404);
        }
        $data = $request->validate([
            'nom' => 'sometimes|required|string',
            'categorie' => 'sometimes|required|string',
            'description' => 'nullable|string',
        ]);
        $point->update($data);
        return response()->json($point);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $point = \App\Models\Point::find($id);
        if (!$point) {
            return response()->json(['message' => 'Point d\'intérêt non trouvé'], 404);
        }
        $point->delete();
        return response()->json(['message' => 'Point d\'intérêt supprimé']);
    }
}
