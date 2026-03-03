<script lang="ts">
  import { onDestroy } from 'svelte';
  import Spinner from 'components/Spinner.svelte';
  import { Lang } from 'state/Lang.svelte';

  const delay = 3000;
  const messages: (keyof typeof Lang.current)[] = [
    'analyzingCV',
    'analyzingJob',
    'processingData',
    'computingOptimizations',
  ];

  let message = $state(0);
  let timer: NodeJS.Timeout;

  const animateMessage = () => {
    message++;
    if (message < messages.length - 1) {
      timer = setTimeout(animateMessage, delay + Math.random() * 1000);  
    }
  };

  timer = setTimeout(animateMessage, delay + Math.random() * 1000);

  onDestroy(() => {
    clearTimeout(timer);
  });
</script>

<div class="loading">
  <div>
    <div class="spinner">
      <Spinner />
    </div>
    <div class="message">
      {Lang.current[messages[message]]}
    </div>
  </div>
</div>

<style>
  .loading {
    display: grid;
    place-items: center;
    height: 17.5rem;
  }

  .spinner {
    position: relative;
    height: 5rem;
  }

  .message {
    color: var(--fg1);
    padding-bottom: 1rem;
  }
</style>
