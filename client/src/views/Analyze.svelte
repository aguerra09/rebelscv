<script lang="ts">
  import Copy from 'components/analyze/Copy.svelte';
  import Feedback from 'components/analyze/Feedback.svelte';
  import Rate from 'components/analyze/Rate.svelte';
  import Score from 'components/analyze/Score.svelte';
  import Searchability from 'components/analyze/Searchability.svelte';
  import Failure from 'icons/Failure.svelte';
  import { Analyze, type Keywords } from 'state/Analyze.svelte';
  import { Lang } from 'state/Lang.svelte';

  // @dani
  // Potentially move this derived state into the global state

  let cvKeywordsMap = $derived(
    (['hard', 'soft'] as (keyof Keywords)[]).reduce((keywords, kind) => {
      Analyze.cv.keywords[kind].forEach((keyword) => {
        const count = keywords[kind].get(keyword.id) || 0;
        keywords[kind].set(keyword.id, count + keyword.count);
      });
      return keywords;
    }, {
      hard: new Map<string, number>(),
      soft: new Map<string, number>(),
    })
  );

  let scores = $derived.by(() => {
    const { hard, soft } = (['hard', 'soft'] as (keyof Keywords)[]).reduce((matches, kind) => {
      matches[kind] = Analyze.job.keywords[kind].reduce((matches, keyword) => (
        matches + Math.min((cvKeywordsMap[kind].get(keyword.id) || 0), keyword.count) / keyword.count
      ), 0);
      return matches;
    }, { hard: 0, soft: 0 });
    const hardScore = Math.min(hard / (Analyze.job.keywords.hard.length || 1), 1);
    const softScore = Math.min(soft / (Analyze.job.keywords.soft.length || 1), 1);
    const searchabilityScore = (
      (Analyze.cv.searchability.contact.address ? 1 : 0)
      + (Analyze.cv.searchability.contact.email ? 1 : 0)
      + (Analyze.cv.searchability.contact.linkedin ? 1 : 0)
      + (Analyze.cv.searchability.contact.phone ? 1 : 0)
      + (Analyze.cv.searchability.sections.abstract ? 1 : 0)
      + (Analyze.cv.searchability.sections.education ? 1 : 0)
      + (Analyze.cv.searchability.sections.experience ? 1 : 0)
      + (Analyze.cv.searchability.sections.skills ? 1 : 0)
    ) / 8;
    return {
      hard: hardScore,
      soft: softScore,
      searchability: searchabilityScore,
      total: hardScore * 0.7 + softScore * 0.2 + searchabilityScore * 0.1,
    };
  });
</script>

<div class="wrapper">
  <div class="sidebar">
    <div class="rate">
      <Rate score={scores.total} />
    </div>
    <div class="reupload">
      <button onclick={() => Analyze.isShowingReupload = true}>
        {Lang.current.reupload}
      </button>
    </div>
    <div class="scores">
      <Score label={Lang.current.searchability} value={scores.searchability} />
      <Score label={Lang.current.hardSkills} value={scores.hard} />
      <Score label={Lang.current.softSkills} value={scores.soft} />
    </div>
  </div>
  <div class="cv">
    <h1>{Analyze.cv.sections.Name}</h1>
    <div class="abstract">{Analyze.cv.sections.Abstract}</div>
  </div>
  <div class="analyze">
    <div class="section">
      <h3>{Lang.current.searchability}</h3>
      <Searchability searchability={Analyze.cv.searchability} />
    </div>
    {#each (['hard', 'soft'] as (keyof Keywords)[]) as kind}
      <div class="section">
        <div class="actions">
          <h3>{Lang.current[`${kind}Skills`]}</h3>
          <Copy keywords={Analyze.job.keywords[kind]} />
        </div>
        <div class="keywords">
          <div class="row heading">
            <div>
              {Lang.current.keywords}
            </div>
            <div>
              {Lang.current.cv}
            </div>
            <div>
              {Lang.current.jobDescription}
            </div>
          </div>
          {#each Analyze.job.keywords[kind] as { id, count }}
            <div class="row">
              <div class="keyword">{id}</div>
              {#if cvKeywordsMap[kind].get(id)}
                <div class="count">{cvKeywordsMap[kind].get(id)}</div>
              {:else}
                <div class="failure">
                  <Failure size="0.875rem" />
                </div>
              {/if}
              <div class="count">
                {count}
              </div>
            </div>
          {/each}
        </div>
      </div>
    {/each}
  </div>
</div>
<Feedback />

<style>
  .wrapper {
    display: grid;
    grid-template-areas: 'sidebar cv' 'sidebar analyze';
    grid-template-columns: auto 1fr;
    gap: 1rem 3rem;
    padding: 0 1rem 1rem;
  }

  .sidebar {
    grid-area: sidebar;
    display: grid;
    align-content: start;
    grid-template-areas: 'rate' 'reupload' 'scores';
    gap: 2rem;
  }

  .rate {
    grid-area: rate;
  }

  .reupload {
    grid-area: reupload;
    display: grid;
  }

  .scores {
    grid-area: scores;
    display: grid;
    gap: 1rem;
  }

  .cv {
    grid-area: cv;
    display: grid;
    gap: 0.5rem;
  }

  .abstract {
    color: var(--fg3);
    max-width: 35rem;
  }

  .analyze {
    grid-area: analyze;
    display: grid;
    align-content: start;
    gap: 1rem;
  }

  .section {
    display: grid;
    align-content: start;
    gap: 0.5rem;
  }

  .actions {
    display: grid;
    grid-auto-flow: column;
    justify-content: start;
    gap: 0.75rem;
  }

  .keywords {
    border: 1px solid var(--bg3);
    border-bottom: 0;
  }

  .row {
    display: grid;
    grid-auto-flow: column;
    grid-template-columns: repeat(auto-fit, 12rem);
    border-bottom: 1px solid var(--bg3);
  }

  .row > div {
    padding: 0.25rem 0.5rem;
    border-right: 1px solid var(--bg3);
  }

  .row > div.keyword {
    text-transform: capitalize;
    user-select: all;
    -webkit-user-select: all;
  }

  .row > div.count {
    padding: 0.25rem 0.75rem;
  }

  .heading {
    position: sticky;
    top: 0;
    background: var(--bg1);
    font-weight: 600;
    z-index: 1;
  }

  .failure {
    color: var(--failure);
  }

  @media (max-width: 900px) {
    .wrapper {
      grid-template-areas: 'cv' 'sidebar' 'analyze';
      grid-template-columns: none;
      grid-template-rows: auto 1fr;
    }
    .sidebar {
      grid-template-areas: 'rate scores' 'reupload reupload';
      grid-template-columns: auto 1fr;
      gap: 1rem 1.5rem;
    }
    .scores {
      align-self: center;
    }
    .row {
      grid-template-columns: 1.5fr 1fr 1fr;
    }
    .row > div:last-child {
      border-right: 0;
    }
  }
</style>
