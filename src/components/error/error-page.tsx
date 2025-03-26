"use client"

import { AlertCircle } from "lucide-react"
import { Button } from "../ui/button"
import { Card, CardDescription, CardTitle } from "../ui/card"

interface ErrorPageProps {
  onRetry: () => void;
}

export function ErrorPage({ onRetry }: ErrorPageProps) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Card className="max-w-lg w-full p-10 bg-white shadow-2xl rounded-2xl border border-gray-200 transform transition-all hover:scale-101">
        <div className="flex flex-col items-center space-y-8">
          <div className="p-8 bg-red-50 rounded-full animate-pulse">
            <AlertCircle className="h-8 w-8 text-red-500" />
          </div>

          <CardTitle className="text-4xl font-bold text-gray-900 text-center">
            Oops! Algo deu errado.
          </CardTitle>

          <CardDescription className="text-xl text-gray-600 text-center">
            Parece que estamos enfrentando problemas técnicos. Por favor, tente
            novamente ou entre em contato conosco se o problema persistir.
          </CardDescription>

          <Button
            onClick={onRetry}
            className="text-white cursor-pointer bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-xl px-10 py-6 text-center"
          >
            Tentar Novamente
          </Button>
        </div>
      </Card>
    </div>
  )
}
