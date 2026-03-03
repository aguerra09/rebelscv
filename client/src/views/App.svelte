<script lang="ts">
  import Footer from 'components/Footer.svelte';
  import Header from 'components/Header.svelte';
  import Reupload from 'dialogs/Reupload.svelte';
  import Analyze from 'views/Analyze.svelte';
  import Cookies from 'views/Cookies.svelte';
  import Home from 'views/Home.svelte';
  import Privacy from 'views/Privacy.svelte';
  import { Router, View } from 'state/Router.svelte';
  import { Scroll } from 'state/Scroll.svelte';
</script>

<div bind:this={Scroll.dom} class="scroll">
  <Header />
  {#if Router.view === View.COOKIES}
    <Cookies />
  {:else if Router.view === View.ANALYZE}
    <Analyze />
  {:else if Router.view === View.HOME}
    <Home  />
  {:else if Router.view === View.PRIVACY}
    <Privacy  />
  {/if}
  <Footer />
</div>
<Reupload />

<style>
  .scroll {
    height: 100%;
    overflow: auto;
    scroll-behavior: smooth;
  }
</style>
