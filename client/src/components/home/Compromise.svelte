<script lang="ts">
  import Success from 'icons/Success.svelte';
  import Dots from 'images/Dots.png';
  import { Lang } from 'state/Lang.svelte';
</script>

<div id="compromise" class="compromise">
  <div class="wrapper">
    <div class="dotsTop">
      <img alt="dots" src={Dots} />
    </div>
    <div class="dotsBottom">
      <img alt="dots" src={Dots} />
    </div>
    <div class="content">
      <h2>{Lang.current.compromiseTitle}</h2>
      <div class="list">
        <div>
          <div class="icon"><Success /></div>
          {Lang.current.compromiseCopyA}
        </div>
        <div>
          <div class="icon"><Success /></div>
          {Lang.current.compromiseCopyB}
        </div>
        <div>
          <div class="icon"><Success /></div>
          {Lang.current.compromiseCopyC}
        </div>
        <div>
          <div class="icon"><Success /></div>
          {Lang.current.compromiseCopyD}
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .compromise {
    display: grid;
    justify-content: center;
    padding: 4rem 1rem;
    overflow: hidden;
  }

  .wrapper {
    position: relative;
    max-width: 60rem;
  }

  .content {
    position: relative;
    background: var(--bg1);
    display: grid;
    gap: 1rem;
    padding: 2rem;
  }

  .dotsTop {
    position: absolute;
    top: -4rem;
    left: -4rem;
  }

  .dotsBottom {
    position: absolute;
    bottom: -4rem;
    right: -4rem;
  }

  .list {
    display: grid;
    gap: 1rem;
  }

  .list > div {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 0.75rem;
  }

  .icon {
    width: 1.25rem;
    height: 1.25rem;
    background: var(--accent);
    color: var(--fg2);
    border-radius: 1.25rem;
    display: grid;
    align-items: center;
    justify-content: center;
  }
</style>
