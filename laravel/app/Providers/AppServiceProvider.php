<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        RateLimiter::for('api', fn (Request $request) => Limit::perMinute(120)
            ->by($request->user()?->id ?? $request->ip()));

        RateLimiter::for('auth', function (Request $request): array {
            $email = $request->input('email');

            return [
                Limit::perMinute(60)->by('ip:'.$request->ip()),
                Limit::perMinute(10)->by('account:'.hash('sha256', is_string($email) ? strtolower($email) : '')),
            ];
        });
    }
}
