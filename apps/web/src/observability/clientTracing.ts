/** Fork: renderer traces are not exported, including through the local OTLP proxy. */
export function configureClientTracing(): Promise<void> {
  return Promise.resolve();
}
