<script lang="ts">
  import Failure from 'icons/Failure.svelte';
  import Success from 'icons/Success.svelte';
  import { type Searchability } from 'state/Analyze.svelte';
  import { Lang } from 'state/Lang.svelte';
  
  let { searchability }: { searchability: Searchability } = $props();

  type Row = { name: keyof typeof Lang.current; success: boolean };

  let sections: { contact: Row[], sections: Row[] } = $derived({
    contact: [
      { name: 'contactAddress', success: searchability.contact.address },
      { name: 'contactEmail', success: searchability.contact.email },
      { name: 'contactLinkedin', success: searchability.contact.linkedin },
      { name: 'contactPhone', success: searchability.contact.phone },
    ],
    sections: [
      { name: 'sectionsAbstract', success: searchability.sections.abstract },
      { name: 'sectionsEducation', success: searchability.sections.education },
      { name: 'sectionsExperience', success: searchability.sections.experience },
      { name: 'sectionsSkills', success: searchability.sections.skills },
    ],
  });
</script>

<div class="searchability">
  {#each (['contact', 'sections'] as (keyof typeof sections)[]) as section}
    <div class="section">
      <h5 class="name">{Lang.current[section]}</h5>
      <div class="rows">
        {#each sections[section] as { name, success }}
          <div class="row">
            <div class="status" class:failure={!success} class:success={success}>
              {#if success}
                <Success size="0.875rem" />
              {:else}
                <Failure size="0.875rem" />
              {/if}
            </div>
            <div>{Lang.current[name]}</div>
          </div>
        {/each}
      </div>
    </div>
  {/each}
</div>

<style>
  .searchability {
    display: grid;
    align-content: start;
    gap: 1rem;
  }

  .section {
    display: grid;
    grid-auto-flow: column;
    grid-template-columns: auto 1fr;
    gap: 0.5rem;
  }

  .name {
    display: grid;
    align-items: center;
    width: 12rem;
    font-weight: 700;
  }

  .rows {
    display: grid;
    align-content: start;
    gap: 0.125rem;
  }

  .row {
    display: grid;
    grid-auto-flow: column;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 0.5rem;
  }

  .status {
    display: grid;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
    border-radius: 1rem;
    color: var(--fg2);
  }

  .failure {
    background: var(--failure);
  }

  .success {
    background: linear-gradient(180deg, var(--successA), var(--successB));
  }
</style>
