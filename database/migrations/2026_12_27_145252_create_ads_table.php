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
        Schema::create('ads', function (Blueprint $table) {
            $table->id();
            // Ownership
            $table->foreignId('user_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->foreignId('category_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->foreignId('place_id')
                ->nullable()
                ->constrained('places')
                ->nullOnDelete();

            $table->string('browser_id')
                ->nullable()
                ->index();

            $table->foreignId('ad_purpose_id')->nullable()->constrained('ad_purposes')
                ->restrictOnDelete();

            // Ad reference
            $table->string('reference_number')->unique()->nullable();

            // Contact information
            $table->string('name')->nullable();
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->string('whatsup')->nullable();

            // Ad information
            $table->string('title');
            $table->string('slug')->unique();
            $table->decimal('price', 12, 2)->nullable();
            $table->longText('description')->nullable();

            // Ad settings
            $table->enum('type', ['free', 'paid'])->default('free');
            $table->boolean('featured')->default(false);
            $table->boolean('published')->default(false);

            // Moderation
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');

            $table->unsignedBigInteger('views')->default(0);
            $table->string('reason')->nullable();

            // Subscription / promotion period
            $table->timestamp('start_date')->nullable();
            $table->timestamp('end_date')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ads');
    }
};
