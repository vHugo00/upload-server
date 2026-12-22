import { jsonSchemaTransform } from 'fastify-type-provider-zod'

type TransformSwaggerSchemaDAta = Parameters<typeof jsonSchemaTransform>[0]

type MultipartBodySchema = {
  required?: string[]
  properties?: Record<string, unknown>
}

export function transformSwaggerSchema(data: TransformSwaggerSchemaDAta) {
  const { schema, url } = jsonSchemaTransform(data)

  if (schema.consumes?.includes('multipart/form-data')) {
    const body = (schema.body ?? {}) as MultipartBodySchema

    schema.body = {
      ...body,
      type: 'object',
      required: [...(body.required ?? []), 'file'],
      properties: {
        ...body.properties,
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    }
  }

  return { schema, url }
}
