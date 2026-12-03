/**
 * Hard stops for this fork (maki11-la/t3code). See FORK_NOTES.md.
 *
 * These are constants, not environment variables. A build of this fork cannot
 * turn the blocked calls back on.
 */

/** Product analytics, including agent-feedback delivery, never leave the machine. */
export const blockProductTelemetry = true;

/** OpenTelemetry export, relay connection traces, and crash-report upload never leave. */
export const blockDiagnosticsExport = true;

/** Project and thread names are never published to the T3 Connect relay. */
export const blockAgentActivityPublish = true;

/**
 * T3 Code does not check for or download its own updates. An update would
 * replace this fork with an upstream build.
 */
export const blockSelfUpdate = true;

/**
 * Background provider version and model-catalog checks stay off. Installing or
 * running a provider the user asked for still contacts that provider.
 */
export const blockProviderUpdateChecks = true;
