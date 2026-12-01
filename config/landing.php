<?php

return [
    'contact_email' => env('FLEETOPS_CONTACT_EMAIL'),
    'plans' => [
        ['name' => 'Starter', 'audience' => 'Small fleet companies', 'features' => ['Rider and vehicle records', 'Daily collections', 'Expense tracking'], 'riders' => null, 'vehicles' => null, 'branches' => null, 'support' => 'Standard support'],
        ['name' => 'Professional', 'audience' => 'Growing fleet companies', 'features' => ['Collection reconciliation', 'Payroll workflows', 'Financial reporting'], 'riders' => null, 'vehicles' => null, 'branches' => null, 'support' => 'Priority support'],
        ['name' => 'Enterprise', 'audience' => 'Large and multi-branch operators', 'features' => ['Multi-branch reporting', 'Role-based controls', 'Onboarding support'], 'riders' => null, 'vehicles' => null, 'branches' => null, 'support' => 'Dedicated onboarding'],
    ],
];
