<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('horaires', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('heure');
            $table->timestamps();
        });

        // Pré-remplir les horaires principaux (optionnel, à placer dans un seeder sinon)
        /*
        DB::table('horaires')->insert([
            ['nom' => "Subah (Prière de l'aube)", 'heure' => '05:30'],
            ['nom' => "Tisbar (Prière de midi)", 'heure' => '14:00'],
            ['nom' => "Takusan (Prière du soir)", 'heure' => '17:30'],
            ['nom' => "Magal (Célébration principale)", 'heure' => '10:00'],
        ]);
        */
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('horaires');
    }
};
