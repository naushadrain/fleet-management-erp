<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="icon" href="{{ asset('fleetops.svg') }}" type="image/svg+xml">
        @isset($seo)
            <title>{{ $seo['title'] }}</title>
            <meta name="description" content="{{ $seo['description'] }}">
            <link rel="canonical" href="{{ $seo['canonical'] }}">
            <meta property="og:type" content="website">
            <meta property="og:site_name" content="FleetOps ERP">
            <meta property="og:title" content="{{ $seo['title'] }}">
            <meta property="og:description" content="{{ $seo['description'] }}">
            <meta property="og:url" content="{{ $seo['canonical'] }}">
            <meta name="twitter:card" content="summary">
            <meta name="twitter:title" content="{{ $seo['title'] }}">
            <meta name="twitter:description" content="{{ $seo['description'] }}">
        @endisset
        <script>
            (() => {
                let theme;
                try {
                    theme = localStorage.getItem('fleet-theme');
                } catch {}
                document.documentElement.classList.toggle('dark',
                    theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches));
            })();
        </script>
        @viteReactRefresh
        @vite('resources/js/app.tsx')
        @inertiaHead
    </head>
    <body class="antialiased">
        @inertia
    </body>
</html>
