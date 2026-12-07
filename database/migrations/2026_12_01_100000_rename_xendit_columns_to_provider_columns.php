<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('applications', function (Blueprint $table) {
            $table->renameColumn('xendit_session_id', 'provider_session_id');
            $table->renameColumn('xendit_payment_id', 'provider_payment_id');
        });
    }

    public function down(): void
    {
        Schema::table('applications', function (Blueprint $table) {
            $table->renameColumn('provider_session_id', 'xendit_session_id');
            $table->renameColumn('provider_payment_id', 'xendit_payment_id');
        });
    }
};
