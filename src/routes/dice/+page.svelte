<script lang="ts">
    let number = $state();

    async function roll() {
        const response = await fetch('/api/roll');
        number = await response.json()
    }
</script>

<button onclick={roll}>Roll a dice</button>

{#if number !== undefined}
    <p>You rolled a {number}</p>
{/if}