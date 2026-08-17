/**
 * Planned script: generates a full seed migration for districts, upazilas,
 * and areas (below the 8 divisions already seeded in migration 018) from
 * geoBoundaries source data for Bangladesh's administrative hierarchy.
 *
 * Not yet implemented — divisions/geo_code convention (BD-A..BD-H) is
 * established in 018_seed_data.sql; districts/upazilas/areas should follow
 * the same geo_code pattern so this script can upsert idempotently the
 * same way the division seed does.
 */

export {};
