"use client"
import { SearchInput } from "../molecules/SearchInput"

interface HeaderProps {
  title: string
  subtitle: string
  variant?: "default" | "detail"
  backButtonText?: string
  onBackClick?: () => void
  className?: string
}

export function Header({
  title,
  subtitle,
  variant = "default",
  backButtonText,
  onBackClick,
  className = "",
}: HeaderProps) {
  const isDetail = variant === "detail"

  return (
    <header className={`bg-white border-b border-slate-200/50 px-6 py-4 ${className}`}>
      {isDetail ? (
        <div className="flex flex-col gap-3">
          {/* Botão de voltar acima */}
          {backButtonText && onBackClick && (
            <div>
              <button
                onClick={onBackClick}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span className="text-sm font-medium">{backButtonText}</span>
              </button>
            </div>
          )}

          {/* Título e subtítulo alinhados à esquerda */}
          <div>
            <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
            <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          {/* Título e subtítulo padrão */}
          <div>
            <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
            <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
          </div>

          {/* Search bar */}
          <div className="flex items-center gap-3">
            <SearchInput placeholder="Search..." />
          </div>
        </div>
      )}
    </header>
  )
}
