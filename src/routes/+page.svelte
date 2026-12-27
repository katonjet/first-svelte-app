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