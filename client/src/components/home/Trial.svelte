<script lang="ts">
  import { Lang } from 'state/Lang.svelte';
  import { Scroll } from 'state/Scroll.svelte';
</script>

<div class="trial">
  <h2>{Lang.current.trialTitle}</h2>
  <h3>
    {Lang.current.trialCopyA}<br />
    {Lang.current.trialCopyB}<br />
    {Lang.current.trialCopyC}
  </h3>
  <div class="action">
    <a href="#upload" onclick={Scroll.toSection}>
      <button>
        {Lang.current.uploadYourCVNow}
      </button>
    </a>
    <div class="cost">{Lang.current.trialCost}</div>
  </div>
</div>

<style>
  .trial {
    position: relative;
    margin: -8rem 1rem 0;
    top: 8rem;
    display: grid;
    justify-items: center;
    gap: 2rem;
    background: var(--accent);
    color: var(--fg2);
    border-radius: 1rem;
    padding: 4rem 2rem;
  }

  h2, h3 {
    text-align: center;
  }

  .action {
    display: grid;
    justify-items: center;
    gap: 1rem;
  }

  a {
    text-decoration: none;
  }

  button {
    background: var(--bg1);
    color: var(--accent);
  }

  .cost {
    color: var(--bg6);
    font-size: 0.75rem;
    line-height: 1.125rem;
  }
</style>
