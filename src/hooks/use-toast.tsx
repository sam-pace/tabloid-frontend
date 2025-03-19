import { toast } from 'sonner'
import { XCircle, CheckCircle, AlertCircle, Info } from 'lucide-react'

type ToastType = 'success' | 'error' | 'warning' | 'info'

export const useToast = () => {
  const showToast = (type: ToastType, title: string, icon: React.ReactNode) => {
    toast(<text>{title}</text>, {
      duration: 3000,
      className: `${type}-toast`,
      position: 'top-right',
      icon: icon,
    })
  }

  return {
    success: (title: string) => showToast('success', title, <CheckCircle />),
    error: (title: string) => showToast('error', title, <XCircle />),
    warning: (title: string) => showToast('warning', title, <AlertCircle />),
    info: (title: string) => showToast('info', title, <Info />),
  }
}
