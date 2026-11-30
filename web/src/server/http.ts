import 'server-only'
import { NextResponse } from 'next/server'

export const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
export const problem = (status: number, code: string, message: string) => json({ ok: false, code, message }, status)
