<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class LandingController extends Controller
{
    public function __invoke(): Response
    {
        $email = config('landing.contact_email');

        return Inertia::render('landing', [
            'contactEmail' => filter_var($email, FILTER_VALIDATE_EMAIL) ?: null,
            'plans' => config('landing.plans'),
            'year' => now(config('business.timezone'))->year,
        ])->withViewData([
            'seo' => [
                'title' => 'FleetOps ERP | Fleet & Rider Management for Nepal',
                'description' => 'Explore FleetOps ERP for daily rider collections, vehicle operations, payroll, inventory, and financial reporting in Nepal.',
                'canonical' => rtrim(config('app.url'), '/').'/',
            ],
        ]);
    }
}
