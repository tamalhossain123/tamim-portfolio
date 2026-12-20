import { seedData } from "./seed";
import { getServerSupabase } from "./supabase";
import type { PortfolioData } from "./types";

/**
 * Content data layer.
 * - Supabase configured  -> read published rows from Supabase (RLS enforced).
 * - Not configured / error / empty table -> fall back to seed content so the
 *   site always renders completely. Fallback is per-collection.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  const supabase = getServerSupabase();
  if (!supabase) return seedData;

  try {
    const table = (name: string) =>
      supabase.from(name).select("*").eq("published", true).order("sort_order");

    const [
      settings, stats, ticker, categories, projects, brands, experience,
      metrics, training, services, process, tools, testimonials,
    ] = await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      table("stats"), table("ticker_items"), table("project_categories"),
      table("projects"), table("brands"), table("experience"), table("metrics"),
      table("training"), table("services"), table("process_steps"),
      table("tools"), table("testimonials"),
    ]);

    const pick = <T,>(rows: T[] | null, fallback: T[]): T[] =>
      rows && rows.length > 0 ? rows : fallback;

    return {
      fromDatabase: true,
      settings: settings.data
        ? { ...seedData.settings, ...settings.data }
        : seedData.settings,
      stats: pick(stats.data, seedData.stats),
      ticker: pick(ticker.data, seedData.ticker),
      categories: pick(categories.data, seedData.categories),
      projects: pick(projects.data, seedData.projects),
      brands: pick(brands.data, seedData.brands),
      experience: pick(experience.data, seedData.experience),
      metrics: pick(metrics.data, seedData.metrics),
      training: pick(training.data, seedData.training),
      services: pick(services.data, seedData.services),
      process: pick(process.data, seedData.process),
      tools: pick(tools.data, seedData.tools),
      testimonials: pick(testimonials.data, seedData.testimonials),
    };
  } catch {
    return seedData;
  }
}
