"use client"
import { useState } from "react"

interface RejectModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (comment: string) => void
  title?: string
  description?: string
  selectedCount?: number
  itemName?: string
}

export function RejectModal({
  isOpen,
  onClose,
  onSubmit,
  title,
  description,
  selectedCount,
  itemName = "item",
}: RejectModalProps) {
  const [rejectComment, setRejectComment] = useState("")

  if (!isOpen) return null

  const handleSubmit = () => {
    if (rejectComment.trim()) {
      onSubmit(rejectComment)
      setRejectComment("") // Limpa o comentário após o envio
    }
  }

  const handleClose = () => {
    setRejectComment("") // Limpa o comentário ao fechar
    onClose()
  }

  const modalTitle = title || (selectedCount ? `Reject ${selectedCount} ${itemName}s` : `Reject ${itemName}`)
  const modalDescription =
    description ||
    `Please provide a reason for rejecting ${
      selectedCount ? `these ${itemName}s` : `this ${itemName}`
    }. This will be sent to the foreign bank.`

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-in fade-in-0">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl animate-in fade-in-0 zoom-in-95">
        <h3 className="text-lg font-semibold mb-4">{modalTitle}</h3>
        <p className="text-sm text-slate-600 mb-4">{modalDescription}</p>
        <textarea
          className="w-full border border-slate-300 rounded-lg p-3 mb-4 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
          placeholder="Enter your comment here..."
          value={rejectComment}
          onChange={(e) => setRejectComment(e.target.value)}
        />
        <div className="flex justify-end gap-3">
          <button
            onClick={handleClose}
            className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed transition-colors"
            disabled={!rejectComment.trim()}
          >
            {selectedCount ? `Reject ${selectedCount} ${itemName}s` : `Reject ${itemName}`}
          </button>
        </div>
      </div>
    </div>
  )
}
