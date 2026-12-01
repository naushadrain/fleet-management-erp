<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $this->withoutVite();

        $this->get('/welcome')
            ->assertOk()
            ->assertSee('<html lang="en">', escape: false)
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->where('locale', 'en')
                ->where('copy.title', 'Fleet & Rider Management')
                ->where('business.currency', 'NPR')
                ->where('business.timezone', 'Asia/Kathmandu'));
    }

    public function test_the_landing_page_shares_public_plans_and_canonical_metadata(): void
    {
        $this->withoutVite();
        config(['app.url' => 'https://fleetops.example']);

        $this->get('/')
            ->assertOk()
            ->assertSee('<link rel="canonical" href="https://fleetops.example/">', escape: false)
            ->assertSee('<meta name="twitter:card" content="summary">', escape: false)
            ->assertInertia(fn (Assert $page) => $page
                ->component('landing')
                ->where('plans.0.name', 'Starter')
                ->where('plans.1.name', 'Professional')
                ->where('plans.2.name', 'Enterprise')
                ->has('contactEmail'));
    }

    public function test_account_links_open_public_availability_pages(): void
    {
        $this->withoutVite();

        foreach (['/login' => 'Login', '/register' => 'Register Company'] as $path => $title) {
            $this->get($path)
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('account-unavailable')
                    ->where('title', $title));
        }
    }

    public function test_welcome_supports_nepali_and_falls_back_for_invalid_languages(): void
    {
        $this->withoutVite();

        $this->get('/?lang=ne')
            ->assertOk()
            ->assertSee('<html lang="ne">', escape: false)
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->where('locale', 'ne')
                ->where('copy.title', 'सवारीसाधन तथा राइडर व्यवस्थापन'));

        $this->get('/?lang[]=ne')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('welcome')->where('locale', 'en'));
    }
}
