<script lang="ts">
  import { onMount } from 'svelte';
  import { Home } from 'state/Home.svelte';
  import { Lang } from 'state/Lang.svelte';

  let input = $state<HTMLTextAreaElement>(null!);
  let canSubmit = $derived(Home.job);

  const submit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    Home.analyze();
  };

  onMount(() => {
    input.focus();
  });
</script>

<form onsubmit={submit}>
  <textarea
    autocomplete="off"
    placeholder={Lang.current.typeJobDescription}
    spellcheck={false}
    bind:this={input}
    bind:value={Home.job}
  ></textarea>
  <div class="submit">
    <button
      type="submit"
      disabled={!canSubmit}
    >
      {Lang.current.analyze}
    </button>
  </div>
</form>

<style>
  form {
    box-sizing: border-box;
    display: grid;
    height: 17.5rem;
    grid-template-rows: 1fr auto;
    gap: 1rem;
    padding: 1rem;
  }

  .submit {
    display: grid;
  }
</style>
