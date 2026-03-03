<script lang="ts">
  import Compromise from 'components/home/Compromise.svelte';
  import Info from 'components/home/Info.svelte';
  import Trial from 'components/home/Trial.svelte';
  import Upload from 'components/home/Upload.svelte';
</script>

<div class="wrapper">
  <Upload />
  <Info />
  <Compromise />
  <Trial />
</div>

<style>
  .wrapper {
    margin: 0 auto;
    max-width: 70rem;
    display: grid;
    gap: 8rem;
  }
</style>
