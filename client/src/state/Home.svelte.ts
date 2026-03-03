import { Analytics } from 'state/Analytics';
import { Analyze } from 'state/Analyze.svelte';
import { Router, View } from 'state/Router.svelte';

export enum Step {
  CV,
  JOB,
  LOADING,
}

let cv = $state<File | null>(null);
let job = $state('');
let step = $state(Step.CV);

export const Home = {
  get job() { return job },
  set job(value) { job = value },
  get step() { return step },
  loadCV(file: File) {
    cv = file;
    step = Step.JOB;
    Analytics.sendEvent('upload_cv');
  },
  async analyze() {
    if (!cv || !job) {
      throw new Error();
    }
    step = Step.LOADING;
    Analytics.sendEvent('upload_jd');
    await Analyze.parseCV(cv, job);
    if (Analyze.hasParsedCV) {
      Router.push(View.ANALYZE);
    } else {
      // @dani @todo Display error in UI
      Home.reset();
    }
  },
  reset() {
    if (Analyze.isParsingCV) {
      Analyze.reset();
    }
    cv = null;
    job = '';
    step = Step.CV;
  },
};
