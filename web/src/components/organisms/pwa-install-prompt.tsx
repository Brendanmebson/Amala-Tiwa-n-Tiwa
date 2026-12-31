'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/atoms/button'
import { CloseIcon } from '@/components/atoms/icons'

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

const DISMISSED_AT_KEY = 'amala-pwa-install-dismissed-at'
const REMIND_AFTER_MS = 14 * 24 * 60 * 60 * 1000

const isInstalled = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  (window.navigator as Navigator & { standalone?: boolean }).standalone === true

const isAppleMobile = () =>
  /iPhone|iPad|iPod/.test(window.navigator.userAgent) ||
  (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1)

export const PwaInstallPrompt = () => {
  const installEvent = useRef<InstallPromptEvent | null>(null)
  const [visible, setVisible] = useState(false)
  const [appleDevice, setAppleDevice] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch((error: unknown) => {
        console.error('Could not register the app service worker.', error)
      })
    }

    const installed = isInstalled()
    const apple = isAppleMobile()
    setAppleDevice(apple)

    let dismissedAt: number | null = null
    try {
      const saved = window.localStorage.getItem(DISMISSED_AT_KEY)
      dismissedAt = saved ? Number(saved) : null
    } catch (error) {
      console.warn('Could not read the app install prompt preference.', error)
    }
    const dismissedRecently = dismissedAt !== null && Date.now() - dismissedAt < REMIND_AFTER_MS

    if (!installed && !dismissedRecently && apple) {
      const timer = window.setTimeout(() => setVisible(true), 5000)
      return () => window.clearTimeout(timer)
    }

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault()
      installEvent.current = event as InstallPromptEvent
      if (!installed && !dismissedRecently) setVisible(true)
    }
    const handleInstalled = () => {
      setVisible(false)
      installEvent.current = null
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const dismiss = () => {
    setVisible(false)
    try {
      window.localStorage.setItem(DISMISSED_AT_KEY, String(Date.now()))
    } catch (error) {
      console.warn('Could not save the app install prompt preference.', error)
    }
  }

  const install = async () => {
    const event = installEvent.current
    if (!event) {
      setShowInstructions(true)
      return
    }
    try {
      await event.prompt()
      const choice = await event.userChoice
      installEvent.current = null
      if (choice.outcome === 'accepted') setVisible(false)
    } catch (error) {
      console.error('Could not open the app install prompt.', error)
      setShowInstructions(true)
    }
  }

  if (!visible) return null

  return (
    <aside
      aria-label="Install Àmàlà Tiwa n Tiwa"
      className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-4 right-4 z-50 rounded-panel border border-line bg-paper p-4 shadow-float md:bottom-6 md:left-6 md:right-auto md:w-[26rem]"
    >
      <div className="flex items-start gap-3">
        <img src="/icons/pwa-192.png" alt="" className="size-12 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1">
          <h2 className="font-chunky">Get quick access</h2>
          <p className="mt-1 text-small text-muted">Add Àmàlà Tiwa to your home screen for easier ordering.</p>
        </div>
        <button type="button" aria-label="Not now" onClick={dismiss} className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-peach">
          <CloseIcon className="size-5" />
        </button>
      </div>
      {showInstructions && (
        <p className="mt-3 rounded-xl bg-cream px-3 py-2 text-small" role="status">
          {appleDevice
            ? 'Tap the Share button in your browser, then choose “Add to Home Screen”.'
            : 'Open your browser menu and choose “Install app” or “Add to Home Screen”.'}
        </p>
      )}
      <div className="mt-3 flex items-center justify-between gap-3">
        <button type="button" onClick={dismiss} className="min-h-11 px-2 text-small font-bold text-muted hover:text-ink">
          Not now
        </button>
        <Button size="sm" onClick={install}>Add to home screen</Button>
      </div>
    </aside>
  )
}
