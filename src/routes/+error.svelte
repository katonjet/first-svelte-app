<!--This error only shows up if an error page is not defined on that route-->

<script lang='ts'>
    import { page } from "$app/state";
    import { emojis } from "#routes/emojis.ts";

    let online = typeof navigator !== "undefined"
        ? navigator.onLine
        : true
</script>


{#if page.status === 404}
    <h1>Not found {emojis[404]}</h1>
{:else if !online}
    <h1>You're offline</h1>
{:else}
    <h1>{page.status} {page.error?.message}</h1>

    <span style="font-size: 10em;">
        {emojis[page.status] ?? emojis[500]}
    </span>
{/if}