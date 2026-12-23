export const ASK_EVENT = 'portfolio:ask';
export const OPEN_JOB_EVENT = 'portfolio:open-job';
export const SHOW_PROJECT_EVENT = 'portfolio:show-project';

export const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView();

/** Open the AI assistant and send it a question. */
export const askAssistant = (question: string) =>
  window.dispatchEvent(new CustomEvent(ASK_EVENT, { detail: question }));

/** Expand a job in the career route and scroll to it. */
export const openJob = (index: number) =>
  window.dispatchEvent(new CustomEvent(OPEN_JOB_EVENT, { detail: index }));

/** Clear project filters, then scroll to and highlight one project. */
export const showProject = (id: string) =>
  window.dispatchEvent(new CustomEvent(SHOW_PROJECT_EVENT, { detail: id }));
