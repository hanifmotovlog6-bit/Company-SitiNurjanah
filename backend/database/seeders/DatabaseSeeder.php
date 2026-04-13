<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Panggil semua seeder
        $this->call([
            ServicesTableSeeder::class,
            PortfoliosTableSeeder::class,
            // PagesTableSeeder::class,
        ]);

        // Buat user admin pakai updateOrCreate biar gak error duplicate
        User::updateOrCreate(
            ['email' => 'admin@example.com'], // Cari berdasarkan email
            [
                'name' => 'Admin',
                'password' => Hash::make('password123'),
            ]
        );

        User::updateOrCreate(
            ['email' => 'hanif@gmail.com'],
            [
                'name' => 'Hanif Rizqullah',
                'password' => Hash::make('hanif123'),
            ]
        );
    }
}
