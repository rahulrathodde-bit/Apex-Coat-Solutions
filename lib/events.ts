/** Lets any "Get an Estimate" button pre-select a service in the contact form. */
export const SELECT_SERVICE_EVENT = "apex:select-service";

export function requestEstimate(serviceTitle: string) {
  window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: serviceTitle }));
}
