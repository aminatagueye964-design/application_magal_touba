<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class HoraireSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('horaires')->insert([
            [
                'nom' => "Subah (Prière de l'aube)",
                'heure' => '05:30',
            ],
            [
                'nom' => "Tisbar (Prière de midi)",
                'heure' => '14:00',
            ],
            [
                'nom' => "Takusan (Prière du soir)",
                'heure' => '17:30',
            ],
            [
                'nom' => "Magal (Célébration principale)",
                'heure' => '10:00',
            ],
        ]);
    }
}
