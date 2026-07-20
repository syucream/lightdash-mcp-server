import { z } from 'zod';

export const ListProjectsRequestSchema = z.object({});

export const GetProjectRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const ListSpacesRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const ListChartsRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const ListDashboardsRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const GetCustomMetricsRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const GetCatalogRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const GetMetricsCatalogRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const GetChartsAsCodeRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const GetDashboardsAsCodeRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const GetMetadataRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
  table: z.string().min(1, 'Table name cannot be empty'),
});

export const GetAnalyticsRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
  table: z.string(),
});

export const GetUserAttributesRequestSchema = z.object({});

export const ListExploresRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
});

export const GetExploreRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
  exploreName: z
    .string()
    .describe(
      'The name of the explore to inspect. Use lightdash_list_explores to discover available explore names.'
    ),
});

export const RunQueryRequestSchema = z.object({
  projectUuid: z
    .string()
    .uuid()
    .describe(
      'The UUID of the project. You can obtain it from the project list.'
    ),
  exploreName: z
    .string()
    .describe(
      'The name of the explore to query. Use lightdash_list_explores to find explore names, then lightdash_get_explore to see available metrics and dimensions.'
    ),
  metrics: z
    .array(z.string())
    .describe(
      'Array of metric field IDs to include in the query. Format is "tablename_metricname", e.g. ["orders_total_revenue", "orders_count"]. Use lightdash_get_explore to see available metric field IDs.'
    ),
  dimensions: z
    .array(z.string())
    .describe(
      'Array of dimension field IDs to include in the query. Format is "tablename_dimensionname", e.g. ["orders_status", "orders_order_date_day"]. Use lightdash_get_explore to see available dimension field IDs.'
    ),
  filters: z
    .object({
      dimensions: z.any().optional(),
      metrics: z.any().optional(),
    })
    .optional()
    .describe(
      'Optional filters to apply. If omitted, no filters are applied and all data is returned.'
    ),
  sorts: z
    .array(
      z.object({
        fieldId: z.string().describe('The field ID to sort by.'),
        descending: z.boolean().describe('True for descending, false for ascending.'),
      })
    )
    .optional()
    .describe('Optional sort order. If omitted, results are returned in default order.'),
  limit: z
    .number()
    .int()
    .min(1)
    .max(5000)
    .optional()
    .default(500)
    .describe('Maximum number of rows to return. Defaults to 500, maximum 5000.'),
});