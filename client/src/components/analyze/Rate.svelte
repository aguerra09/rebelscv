<script lang="ts" module>
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
</script>

<script lang="ts">
  import { Theme } from 'state/Theme.svelte';

  let { score }: { score: number} = $props();

  let image = $derived.by(() => {
    canvas.width = 288;
    canvas.height = 288;

    ctx.lineWidth = 16;
    const radius = canvas.width * 0.5 - (ctx.lineWidth * 0.5);
    const offset = ctx.lineWidth * 0.5 / radius;

    ctx.strokeStyle = Theme.getVariable('--bg5');
    ctx.beginPath();
    ctx.arc(canvas.width * 0.5, canvas.height * 0.5, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineCap = 'round';
    if (score < 0.5) {
      ctx.strokeStyle = Theme.getVariable('--failure');
    } else {
      const gradient = ctx.createConicGradient(Math.PI * -0.5, canvas.width * 0.5, canvas.height * 0.5);
      gradient.addColorStop(0, Theme.getVariable('--successA'));
      gradient.addColorStop(score, Theme.getVariable('--successB'));
      ctx.strokeStyle = gradient;
    }
    ctx.beginPath();
    ctx.arc(canvas.width * 0.5, canvas.height * 0.5, radius, Math.PI * -0.5 + offset, Math.PI * -0.5 + Math.PI * 2 * score - offset);
    ctx.stroke();

    return canvas.toDataURL();
  });
</script>

<div class="rate">
  <img alt="rate" crossorigin="anonymous" src={image} />
  <h1 class="percent">
    {Math.round(score * 100)}%
  </h1>
</div>

<style>
  .rate {
    display: grid;
    gap: 0.25rem;
    width: 18rem;
    position: relative;
  }

  .rate > img {
    width: 100%;
  }

  .percent {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-weight: 700;
  }

  @media (max-width: 900px) {
    .rate {
      width: 10rem;
    }
  }
</style>
