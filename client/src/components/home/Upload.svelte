<script lang="ts">
  import CV from 'components/form/CV.svelte';
  import Job from 'components/form/Job.svelte';
  import Loading from 'components/form/Loading.svelte';
  import { Home, Step } from 'state/Home.svelte';
  import { Lang } from 'state/Lang.svelte';
</script>

<div id="upload" class="upload">
  <h1>
    {Lang.current.copyPrimary}<br />
    {Lang.current.copySecondary}
  </h1>
  <h3>
    {Lang.current.copyTertiary}
  </h3>
  <div class="content">
    <div class="steps">
      <div class="step" class:enabled={Home.step === Step.CV}>
        <div class="number">1</div>
        <div>{Lang.current.stepA}</div>
      </div>
      <div class="step" class:enabled={Home.step === Step.JOB}>
        <div class="number">2</div>
        <div>{Lang.current.stepB}</div>
      </div>
      <div class="step" class:enabled={Home.step === Step.LOADING}>
        <div class="number">3</div>
        <div>{Lang.current.stepC}</div>
      </div>
    </div>
    <div class="form">
      {#if Home.step === Step.CV}
        <CV load={Home.loadCV} />
      {:else if Home.step === Step.JOB}
        <Job />
      {:else if Home.step === Step.LOADING}
        <Loading />
      {/if}
    </div>
  </div>
</div>

<style>
  .upload {
    display: grid;
    gap: 1rem;
    padding: 0 1rem;
  }

  .upload > h1, .upload > h3 {
    text-align: center;
  }

  .content {
    padding-top: 1rem;
  }

  .steps {
    position: relative;
    top: 4.5rem;
    height: 6rem;
    margin: -4.5rem auto 0;
    max-width: 50rem;
    padding: 0 1rem;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 0.5rem;
  }

  .step {
    display: grid;
    grid-template-rows: auto 1fr;
    gap: 0.5rem;
    justify-items: center;
    text-align: center;
    color: var(--fg3);
    font-size: 0.75rem;
    line-height: 1.125rem;
    text-transform: uppercase;
  }

  .number {
    width: 2.75rem;
    height: 2.75rem;
    background: var(--bg1);
    border: 0.25rem solid var(--bg3);
    border-radius: 2.75rem;
    color: var(--bg3);
    display: grid;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    line-height: 2.75rem;
    font-weight: 700;
  }

  .step.enabled {
    color: var(--fg1);
    font-weight: 700;
  }

  .step.enabled .number {
    background: var(--bg4);
    border-color: var(--bg2);
    color: var(--fg1);
  }

  .form {
    background: var(--bg1);
    border: 0.25rem  dashed var(--bg2);
    border-radius: 1rem;
    padding: 4rem 0 2rem;
  }
</style>
