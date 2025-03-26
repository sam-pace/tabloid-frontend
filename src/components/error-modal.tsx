import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog"
import { Button } from "./ui/button"

export default function ErrorModal({ errors, open, onClose }: { errors: any; open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Erros no Upload</DialogTitle>
          <DialogDescription>Confira os erros detalhados do upload abaixo:</DialogDescription>
        </DialogHeader>

        <div className="space-y-3 max-h-[400px] overflow-y-auto">
          {errors.map((errorItem: any, index: number) => (
            <div key={index} className="p-3 bg-red-100 rounded-md">
              {errorItem.errors.map((err: any, i: number) => (
                <div key={i}>
                  <ul className="text-xs text-red-600 list-disc pl-4">
                    {err.messages.map((msg: string, j: number) => (
                      <li key={j}>{msg}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        <DialogClose asChild>
          <Button className="w-full bg-gray-700 text-white hover:bg-gray-800">
            Fechar
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
