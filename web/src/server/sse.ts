import 'server-only'

/**
 * Server-sent events by polling the store. Works the same on the file store
 * and Supabase, survives serverless limits (EventSource reconnects by itself).
 */
export const pollingStream = <T>(request: Request, load: () => Promise<T | null>, intervalMs = 2500, maxMs = 55_000) => {
  const encoder = new TextEncoder()
  let last = ''
  const stream = new ReadableStream<Uint8Array>({
    start: async (controller) => {
      const started = Date.now()
      const send = (event: string, data: unknown) => controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`))
      controller.enqueue(encoder.encode('retry: 3000\n\n'))
      while (!request.signal.aborted && Date.now() - started < maxMs) {
        try {
          const value = await load()
          const serialised = JSON.stringify(value)
          if (serialised !== last) {
            last = serialised
            send('update', value)
          } else controller.enqueue(encoder.encode(': ping\n\n'))
        } catch {
          send('error', { message: 'Live updates paused. Retrying.' })
        }
        await new Promise((resolve) => setTimeout(resolve, intervalMs))
      }
      controller.close()
    },
  })
  return new Response(stream, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' } })
}
