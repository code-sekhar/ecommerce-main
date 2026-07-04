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
        Schema::create('bike_models', function (Blueprint $table) {
            $table->id();
            $table->string('name')->nullable();
            $table->string('bike_model_code')->nullable();
            $table->string('image')->nullable();
            $table->unsignedBigInteger('bikes_brand_id')->nullable();
            $table->foreign('bikes_brand_id')
                ->references('id')
                ->on('bikes')
                ->nullOnDelete();
            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bike_models');
    }
};
