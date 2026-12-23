<script lang="ts">
    interface MenuList {
        link: string;
        title: string;
    }
    const list: MenuList[] = [
        {link: '/todov1', title: 'Form: Todo list V1'},
        {link: '/dice', title: 'API - GET: Roll a dice'},
        {link: '/todov2', title: 'API - POST: Todo list V2'},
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