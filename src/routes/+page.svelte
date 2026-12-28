<script lang="ts">
    interface MenuList {
        link: string;
        title: string;
    }
    const list: MenuList[] = [
        {link: '/todov1', title: 'Form: Todo list V1'},
        {link: '/dice', title: 'API - GET: Roll a dice'},
        {link: '/todov2', title: 'API: Todo list V2'},
        {link: '/error/app', title: 'Error: App defined'},
        {link: '/error/unknown', title: 'Error: Unknown error or bug'},
        {link: '/error/404', title: 'Error: Invoke 404'},
        {link: '/error/layout', title: 'Error: Break layout'},
        {link: '/redirect/a', title: 'Redirect: From A to B'},
        {link: '/ping', title: 'Server Hook: /ping Path'}, //see hooks.server.ts for "Server Hook" related functions //handle
        {link: '/hook/answer', title: 'Server Hook: Answer value from server'}, // handle
        {link: '/hook/serverroute', title: 'Server Hook: API re-route from C to D'}, //handleFetch
        {link: '/render/nossr', title: 'Page options: No SSR - Get Window Resolution'}, //see +page.server.ts in the relevant path
        {link: '/render/nocsr', title: 'Page options: No CSR - Simple counter'}, //see +page.server.ts in the relevant path
        {link: '/render/prerender', title: 'Page options: Prerender (requires build and run)'}, 
        {link: '/render/slash/never', title: 'Page options: Trailing slash - Never (default)'}, 
        {link: '/render/slash/always', title: 'Page options: Trailing slash - Always'}, 
        {link: '/render/slash/ignore', title: 'Page options: Trailing slash - Ignore 1 (no trail) (not recommended)'}, 
        {link: '/render/slash/ignore/', title: 'Page options: Trailing slash - Ignore 2 (trail) (not recommended)'}, 
    ]
</script>

<div class="homepage">

    <div>
        <h1>Tutorial Menu</h1>

        <ul>
            {#each list as data (data.link)}
            <li>
                <a href={data.link}>{data.title}</a>
            </li>
            {/each}

        </ul>
    </div>

</div>