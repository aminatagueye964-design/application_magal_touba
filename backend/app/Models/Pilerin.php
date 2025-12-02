<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pilerin extends Model
{
    protected $fillable = [
        'nom', 'telephone', 'ville',
    ];
}
