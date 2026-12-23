<!--
//action_deprecated - see https://svelte.dev/docs/svelte/compiler-warnings#action_deprecated

from:
use:enhance={()=>{
    creating=true;

    return async ({update}) => {
        await update();
        creating=false;
    }
}}

to:
{@attach fromAction(enhance, ()=>()=>{
    creating = true

    return async ({update})=>{
        await update()
        creating = false
    }
})}
-->

<script lang='ts'>
    import { fly, slide } from "svelte/transition";
    import { enhance } from "$app/forms";

    //action_deprecated - see above
    import { fromAction } from "svelte/attachments";

	let { data, form } = $props();

    let creating = $state(false)
    let deleting = $state<string[]>([])

</script>

<div class="centered">
	<h1>todos</h1>

    {#if form?.error}
        <p class="error">{form.description}</p>
    {/if}

    <form
        method="POST" 
        action="?/create" 
        {@attach fromAction(enhance, ()=>()=>{
            creating = true

            return async ({update})=>{
                await update()
                creating = false
            }
        })}
    >
        <label>
            add a todo:
            <input 
                disabled={creating}
                type="text"
                name="description"
                autocomplete="off"
                required
                value={form?.error ?? ''}
            />
        </label>
    </form>

	<ul class="todos">
		{#each data.todos?.filter((todo) => !deleting.includes(todo.id)) as todo (todo.id)}
			<li in:fly={{ y:20 }} out:slide>
                <form
                    method="POST"
                    action="?/delete" 
                    {@attach fromAction(enhance, ()=>()=> {
                        deleting = [...deleting, todo.id]
                        return async ({update}) => {
                            await update();
                            deleting = deleting.filter((targetId) => targetId !== todo.id)
                        }
                    })}
                >
                    <input type="hidden" name="id" value={todo.id} />
                    <span>
                        {todo.description}
                    </span>
                    <button aria-label="Mark as complete"></button>
                </form>
			</li>
		{/each}
	</ul>

    {#if creating}
        <span class="saving">saving...</span>
    {/if}
</div>

<style>
	.centered {
		max-width: 20em;
		margin: 0 auto;
	}

	label {
		width: 100%;
	}

	input {
		flex: 1;
	}

	span {
		flex: 1;
	}

	button {
		border: none;
		background: url(/remove.svg) no-repeat 50% 50%;
		background-size: 1rem 1rem;
		cursor: pointer;
		height: 100%;
		aspect-ratio: 1;
		opacity: 0.5;
		transition: opacity 0.2s;
	}

	button:hover {
		opacity: 1;
	}

	.saving {
		opacity: 0.5;
	}
</style>
