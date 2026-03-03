<script lang="ts">
  import { Spinner } from 'spin.js';
  import 'spin.js/spin.css';
  import { Theme } from 'state/Theme.svelte';

  let target = $state<HTMLDivElement>(null!);

  $effect(() => {
    const spinner = new Spinner({ color: Theme.getVariable('--fg1') }).spin(target);
    return () => {
      spinner.stop();
    };
  })
</script>

<div bind:this={target}></div>
