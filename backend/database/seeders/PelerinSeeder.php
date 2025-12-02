<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PelerinSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('pilerins')->insert([
            [
                'nom' => 'Mamadou Ndiaye',
                'telephone' => '771234567',
                'ville' => 'Dakar',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'nom' => 'Fatou Diop',
                'telephone' => '781234567',
                'ville' => 'Touba',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'nom' => 'Ibrahima Ba',
                'telephone' => '761234567',
                'ville' => 'Thiès',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
