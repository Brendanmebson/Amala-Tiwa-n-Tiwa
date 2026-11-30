/** Bulk & party orders stay hidden until the client confirms the service. */
export const isBulkEnabled = () => process.env.NEXT_PUBLIC_FEATURE_BULK === '1'
