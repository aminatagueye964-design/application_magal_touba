<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PelerinController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Liste des pèlerins
        return response()->json(\App\Models\Pilerin::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Inscription d'un pèlerin
        $data = $request->validate([
            'nom' => 'required|string',
            'telephone' => 'nullable|string',
            'ville' => 'nullable|string',
        ]);
        $pelerin = \App\Models\Pilerin::create($data);
        return response()->json($pelerin, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $pelerin = \App\Models\Pilerin::find($id);
        if (!$pelerin) {
            return response()->json(['message' => 'Pèlerin non trouvé'], 404);
        }
        return response()->json($pelerin);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $pelerin = \App\Models\Pilerin::find($id);
        if (!$pelerin) {
            return response()->json(['message' => 'Pèlerin non trouvé'], 404);
        }
        $data = $request->validate([
            'nom' => 'sometimes|required|string',
            'telephone' => 'nullable|string',
            'ville' => 'nullable|string',
        ]);
        $pelerin->update($data);
        return response()->json($pelerin);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $pelerin = \App\Models\Pilerin::find($id);
        if (!$pelerin) {
            return response()->json(['message' => 'Pèlerin non trouvé'], 404);
        }
        $pelerin->delete();
        return response()->json(['message' => 'Pèlerin supprimé']);
    }
}
