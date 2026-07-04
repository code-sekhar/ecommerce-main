<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('category_id');
            $table->unsignedBigInteger('brand_id')->nullable();
            $table->unsignedBigInteger('bike_id')->nullable();
            $table->unsignedBigInteger('bike_models_id')->nullable();
            $table->unsignedBigInteger('hsn_code_id')->nullable();


            $table->foreign('category_id')->references('id')->on('categories')->cascadeOnUpdate()->restrictOnDelete();
            $table->foreign('brand_id')->references('id')->on('brands')->cascadeOnUpdate()->restrictOnDelete();
            $table->foreign('bike_id')->references('id')->on('bikes')->cascadeOnUpdate()->restrictOnDelete();
            $table->foreign('bike_models_id')->references('id')->on('bike_models')->nullOnDelete();
            $table->foreign('hsn_code_id')->references('id')->on('h_s_n_codes')->nullOnDelete();
            $table->json('size_chart')->nullable();


            $table->string('name');
            $table->string('slug')->unique();
            $table->text('short_description')->nullable();
            $table->text('description')->nullable();
            $table->decimal('price', 10, 2);
            $table->decimal('discount_price', 10, 2)->nullable();
            $table->integer('stock')->default(0);
            $table->json('sizes')->nullable();   // [S, M, L, XL]
            $table->json('images')->nullable();  // multiple images
            $table->json('images_gallery')->nullable();
            $table->string('badge_icon');
            $table->json('colors')->nullable(); // ["red", "blue", "green"]
            $table->float('rating')->default(0);
            $table->enum('is_banner', ['yes', 'no'])->default('no');

            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down()
    {
        Schema::dropIfExists('products');
    }
};
