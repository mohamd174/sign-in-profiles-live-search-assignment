import type { ComponentType } from "react";

export interface PlatformModule {
  /** Stable identifier used by the feature-flag configuration. */
  id: string;
  /** Text shown in the main navigation. */
  name: string;
  /** Absolute route path for the module's landing page. */
  path: string;
  /** Whether this module is available in this deployment. */
  enabled: boolean;
  /** Optional icon component for future navigation use. */
  icon?: ComponentType<{ className?: string }>;
}

/**
 * Keep module definitions in one place. Add modules here as they are built.
 * A module is included in navigation only when its feature flag is enabled.
 */
export const platformModules: PlatformModule[] = [];

export function getEnabledModules(
  modules: PlatformModule[] = platformModules,
): PlatformModule[] {
  return modules.filter((module) => module.enabled);
}
