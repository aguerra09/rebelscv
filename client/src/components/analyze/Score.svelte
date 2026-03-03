<script lang="ts">
  let { label, value }: { label: string; value: number } = $props();
</script>

<div class="score">
  <div class="info">
    <h5>{label}</h5>
    <div class="percent">{Math.round(value * 100)}%</div>
  </div>
  <div class="progress">
    <div class="bar" class:failure={value < 0.5} class:success={value >= 0.5} style="width: {value * 100}%"></div>
  </div>
</div>

<style>
  .score {
    display: grid;
    gap: 0.25rem;
  }

  .info {
    display: grid;
    grid-template-columns: 1fr auto;
  }

  .percent {
    color: var(--fg1);
  }

  .progress {
    display: grid;
    height: 1rem;
    background: var(--bg5);
    border-radius: 0.25rem;
    overflow: hidden;
  }

  .bar {
    border-radius: 0.125rem;
  }

  .failure {
    background: var(--failure);
  }

  .success {
    background: linear-gradient(90deg, var(--successA), var(--successB));
  }
</style>
