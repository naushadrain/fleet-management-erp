<?php

use App\Http\Controllers\LandingController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

$welcome = function (Request $request) {
    $locale = $request->query()['lang'] ?? config('app.locale');
    app()->setLocale(in_array($locale, ['en', 'ne'], true) ? $locale : 'en');

    return Inertia::render('welcome', ['copy' => __('welcome')]);
};

Route::get('/welcome', $welcome)->name('welcome');

Route::get('/', function (Request $request, LandingController $landing) use ($welcome) {
    return $request->query->has('lang') ? $welcome($request) : $landing();
})->name('home');

Route::get('/login', fn () => Inertia::render('account-unavailable', [
    'title' => 'Login',
    'year' => now(config('business.timezone'))->year,
]))->name('login');

Route::get('/register', fn () => Inertia::render('account-unavailable', [
    'title' => 'Register Company',
    'year' => now(config('business.timezone'))->year,
]))->name('register');
