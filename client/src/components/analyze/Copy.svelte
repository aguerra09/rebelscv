<script lang="ts">
  import { onDestroy } from 'svelte';
  import Copy from 'icons/Copy.svelte';
  import { type Keyword } from 'state/Analyze.svelte';
  import { Lang } from 'state/Lang.svelte';

  let { keywords }: { keywords: Keyword[] } = $props();

  let hasCopied = $state(false);
  let timer: NodeJS.Timeout;

  const copy = () => {
    clearTimeout(timer);
    navigator.clipboard.writeText(
      keywords.map(({ id }) => id).join(', ')
    );
    hasCopied = true;
    timer = setTimeout(() => {
      hasCopied = false;
    }, 1000);
  };

  onDestroy(() => {
    clearTimeout(timer);
  });
</script>

<button onclick={copy}>
  <Copy size="0.875rem" />
  {#if hasCopied}
    {Lang.current.copied}
  {:else}
    {Lang.current.copyAll}
  {/if}
</button>

<style>
  button {
    padding: 0 0.5rem;
    gap: 0.5rem;
    font-size: 0.75rem;
    line-height: 1.125rem;
    font-weight: 400;
  }
</style>
