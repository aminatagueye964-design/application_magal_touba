<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PointSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('points')->insert([
            [
                'nom' => 'Mosquée de Touba',
                'categorie' => 'Lieu de prière',
                'description' => 'La grande mosquée emblématique de Touba.'
            ],
            [
                'nom' => 'Mausolée de Cheikh Ahmadou Bamba',
                'categorie' => 'Site historique',
                'description' => 'Lieu de recueillement du fondateur du mouridisme.'
            ],
            [
                'nom' => 'Marché de Touba',
                'categorie' => 'Commerce',
                'description' => 'Grand marché central de la ville.'
            ],
            [
                'nom' => 'Point de restauration',
                'categorie' => 'Service',
                'description' => 'Espace pour se restaurer durant le Magal.'
            ],
            [
                'nom' => 'Centre d\'information',
                'categorie' => 'Service',
                'description' => 'Point d\'accueil et d\'information pour les pèlerins.'
            ],
            [
                'nom' => 'Service médical',
                'categorie' => 'Santé',
                'description' => 'Assistance médicale et premiers secours.'
            ],
        ]);
    }
}
