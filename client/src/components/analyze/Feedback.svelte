<script lang="ts">
  import { Analyze } from 'state/Analyze.svelte';
  import { Lang } from 'state/Lang.svelte';

  let message = $state('');
  const onSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (!message) {
      return;
    }
    await Analyze.sendFeedback(message);
    message = '';
  };
</script>

<div class="feedback">
  <div class="wrapper">
    <div class="form">
      <div class="info">
        <h2>{Lang.current.feedbackTitle}</h2>
        <div>{Lang.current.feedbackCopyA}</div>
        <div>{Lang.current.feedbackCopyB}</div>
      </div>
      <div>
        <form onsubmit={onSubmit}>
          <textarea
            placeholder={Lang.current.feedbackPlaceholder}
            disabled={!!Analyze.isSendingFeedback}
            bind:value={message}
          ></textarea>
          <button
            type="submit"
            disabled={!!Analyze.isSendingFeedback}
          >
            {#if Analyze.isSendingFeedback}
              {Lang.current.feedbackSending}
            {:else}
              {Lang.current.feedbackSend}
            {/if}
          </button>
        </form>
      </div>
    </div>
  </div>
</div>

<style>
  .feedback {
    background: var(--bg2);
    padding: 1rem 1rem 0;
  }
  .wrapper {
    margin: 0 auto;
    max-width: 70rem;
  }
  .form {
    background: var(--bg4);
    border-radius: 1.25rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding: 4rem;
  }
  .info {
    display: grid;
    gap: 1rem;
  }
  form {
    position: relative;
  }
  form > button {
    position: absolute;
    right: 1rem;
    bottom: 1rem;
    background: var(--accent);
  }
  form > textarea {
    height: 12rem;
  }
  @media (max-width: 900px) {
    .form {
      grid-template-columns: none;
      padding: 2rem;
    }
  }
</style>
    