import { Avatar } from "../atoms/Avatar"

interface UserProfileProps {
  name: string
  role: string
  initials: string
  className?: string
}

export function UserProfile({ name, role, initials, className = "" }: UserProfileProps) {
  return (
    <div
      className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all duration-200 hover:bg-[#007298]/5 ${className}`}
    >
      <Avatar size="medium">{initials}</Avatar>
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-slate-800">{name}</span>
        <span className="text-xs text-slate-500">{role}</span>
      </div>
    </div>
  )
}
