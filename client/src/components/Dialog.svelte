<script lang="ts">
  import { type Snippet } from 'svelte';

  let { children, isModal = false, enabled = $bindable() }: { children: Snippet; isModal?: boolean; enabled: boolean } = $props();

  const hide = (e: MouseEvent) => {
    if (!isModal && e.currentTarget === e.target) {
      enabled = false;
    }
  };
</script>

{#if enabled}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="overlay" onmousedown={hide}>
    <div class="dialog">
      {@render children?.()}
    </div>
  </div>
{/if}

<style>
  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    backdrop-filter: blur(0.25rem);
    display: grid;
    place-items: center;
    overflow-y: auto;
    z-index: 100;
  }

  .dialog {
    width: 80%;
    max-width: 30rem;
    background: var(--bg1);
    border: 1px solid var(--bg2);
    border-radius: 0.5rem;
  }
</style>
