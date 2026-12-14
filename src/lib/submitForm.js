import { site } from '@/config/site';

const { simulatedDelayMs, referencePrefix } = site.formSettings;

/**
 * The single submit point for every form on the site (quote wizard and
 * contact form).
 *
 * This is a placeholder: the site has no backend, so it waits briefly and
 * resolves as if the request succeeded. To make submissions real, replace the
 * body with a fetch() to a form service or API and keep the same return shape:
 *   { reference?: string }
 *
 * @param {'quote' | 'contact'} type  which form is submitting
 * @param {object} payload            the validated form values
 */
export async function submitForm(type, payload) {
  if (import.meta.env.DEV) console.info(`[Tindal] ${type} form (placeholder submit, nothing is sent)`, payload);
  await new Promise((resolve) => setTimeout(resolve, simulatedDelayMs));
  return {
    reference: `${referencePrefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`,
  };
}
