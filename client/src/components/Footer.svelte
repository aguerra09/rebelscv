<script lang="ts">
  import Link from 'components/Link.svelte';
  import { Lang } from 'state/Lang.svelte';
  import { Router, View } from 'state/Router.svelte';
</script>

<div class="footer" class:home={Router.view === View.HOME}>
  <div class="links">
    <Link isButton={true} view={View.PRIVACY}>
      <span class="link">{Lang.current.privacyPolicy}</span>
    </Link>
    <Link isButton={true} view={View.COOKIES}>
      <span class="link">{Lang.current.cookiesPolicy}</span>
    </Link>
  </div>
</div>

<style>
  .footer {
    display: grid;
    justify-content: center;
    padding: 4rem 0;
    background: var(--bg2);
  }

  .footer.home {
    padding-top: 12rem;
  }

  .links {
    display: grid;
    grid-auto-flow: column;
    gap: 2rem;
  }

  .link {
    color: var(--fg2);
    text-decoration: underline;
  }

  @media (max-width: 900px) {
    .links {
      grid-auto-flow: row;
      text-align: center;
    }
  }
</style>
