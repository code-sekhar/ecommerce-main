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
        Schema::create('inventory_logs', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('product_id');

            $table->foreign('product_id')->references('id')->on('products')->constrained()->cascadeOnDelete();
            // $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->enum('type', ['add', 'sale', 'return', 'adjust']);
            $table->integer('quantity');
            $table->string('source')->nullable(); // web, shop, admin
            $table->unsignedBigInteger('order_id');

            $table->foreign('order_id')->references('id')->on('orders')->constrained()->cascadeOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inventory_logs');
    }
};
