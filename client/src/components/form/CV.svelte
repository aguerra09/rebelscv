<script lang="ts">
  import Upload from 'icons/Upload.svelte';
  import { Lang } from 'state/Lang.svelte';

  let { load }: { load: (file: File) => void } = $props();

  let isDragging = $state<number>(0);
  let isDraggingValid = $state<boolean>(false);

  const browseCV = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/pdf';
    input.oncancel = () => {
      input.oncancel = null;
      input.onchange = null;
    };
    input.onchange = () => {
      if (!input.files?.length || input.files[0].type !== 'application/pdf') {
        return;
      }
      load(input.files[0]);
    };
    input.click();
  };

  const dragEnter = (e: DragEvent) => {
    e.preventDefault();
    isDragging++;
    if (isDragging === 1) {
      isDraggingValid = !!(e.dataTransfer?.items.length && e.dataTransfer.items[0].type === 'application/pdf');
    }
  };

  const dragLeave = (e: DragEvent) => {
    e.preventDefault();
    isDragging--;
  };

  const dropCV = (e: DragEvent) => {
    e.preventDefault();
    isDragging = 0;
    if (!e.dataTransfer?.files.length || e.dataTransfer.files[0].type !== 'application/pdf') {
      return;
    }
    load(e.dataTransfer.files[0]);
  };

  const prevent = (e: Event) => e.preventDefault();
</script>

<svelte:window
  ondragenter={dragEnter}
  ondragleave={dragLeave}
  ondragover={prevent}
  ondrop={dropCV}
/>

<div class="cv" class:valid={isDragging && isDraggingValid} class:invalid={isDragging && !isDraggingValid}>
  <div>
    <Upload size="2.25rem" />
  </div>
  <div class="drop">
    {Lang.current.dropCV}
    <span class="alternative">{Lang.current.or}</span>
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_missing_attribute -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <a onclick={browseCV}>
      {Lang.current.browseDevice}
    </a>
  </div>
  <div class="mobile">
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_missing_attribute -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <a onclick={browseCV}>
      {Lang.current.uploadYourCV}
    </a>
  </div>
  <div class="accept">
    {Lang.current.supportedFormats}
    (*.pdf)
  </div>
</div>

<style>
  .cv {
    display: grid;
    place-content: center;
    justify-content: center;
    width: 100%;
    height: 8rem;
    text-align: center;
    gap: 1rem;
    padding: 2rem 0;
  }

  .drop, .mobile {
    font-size: 1.5rem;
    line-height: 2.25rem;
  }

  .alternative {
    color: var(--fg3);
  }

  .accept {
    color: var(--fg3);
    font-size: 0.875rem;
    line-height: 1.3125rem;
  }

  .mobile {
    display: none;
  }

  @media (max-width: 900px) {
    .drop {
      display: none;
    }

    .mobile {
      display: block;
    }
  }
</style>
