<script lang="ts">
  import Info from 'images/Info.png';
  import { Lang } from 'state/Lang.svelte';
</script>

<div id="info" class="info">
  <div class="content">
    <h2>{Lang.current.infoTitle}</h2>
    <h3>
      {Lang.current.infoCopy}
    </h3>
    <div class="list">
      <div>
        <div class="number">1</div>
        {Lang.current.infoListCopyA}
      </div>
      <div>
        <div class="number">2</div>
        {Lang.current.infoListCopyB}
      </div>
      <div>
        <div class="number">3</div>
        {Lang.current.infoListCopyC}
      </div>
    </div>
  </div>
  <div class="image">
    <img class="image" alt="Info" src={Info} />
  </div>
</div>

<style>
  .info {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding: 0 1rem;
  }

  .content {
    display: grid;
    gap: 1rem;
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

  .number {
    width: 2.125rem;
    height: 2.125rem;
    background: var(--bg6);
    border-radius: 2.125rem;
    display: grid;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    line-height: 2.125rem;
  }

  .image {
    display: grid;
    justify-content: center;
  }

  .image > img {
    max-width: 100%;
    border-radius: 1.25rem;
  }
  
  @media (max-width: 900px) {
    .info {
      grid-template-columns: none;
    }
  }
</style>
