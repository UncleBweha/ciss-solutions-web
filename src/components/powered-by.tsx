import { cn } from '@/lib/utils'

export function PoweredBy({ className }: { className?: string }) {
  return (
    <p className={cn('text-center text-xs text-fg-muted', className)}>
      Powered by{' '}
      <a href="https://dev.neurosparktech.co.ke" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-fg">
        Neurospark Technologies
      </a>
    </p>
  )
}
