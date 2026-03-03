<script lang="ts">
  import CV from 'components/form/CV.svelte';
  import Dialog from 'components/Dialog.svelte';
  import Loading from 'components/form/Loading.svelte';
  import { Analytics } from 'state/Analytics';
  import { Analyze } from 'state/Analyze.svelte';

  let isLoading = $state(false);

  const load = async (file: File) => {
    isLoading = true;
    Analytics.sendEvent('reupload_cv');
    await Analyze.parseCV(file, Analyze.job.text);
    isLoading = false;
    Analyze.isShowingReupload = false;
  };
</script>

<Dialog isModal={isLoading} bind:enabled={Analyze.isShowingReupload}>
  {#if isLoading}
    <Loading />
  {:else}
    <CV load={load} />
  {/if}
</Dialog>
