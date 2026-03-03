<script lang="ts">
  import { type Snippet } from 'svelte';
  import { Router, View } from 'state/Router.svelte';

  let { children, isButton, view }: { children: Snippet; isButton?: boolean; view: View } = $props();
</script>

<a
  class:button={isButton}
  href={Router.getURL(view)}
  onclick={(e) => { e.preventDefault(); Router.push(view) } }
>
  {@render children?.()}
</a>

<style>
  .button {
    display: grid;
    grid-auto-flow: column;
    color: var(--fg1);
    text-decoration: none;
  }
</style>
