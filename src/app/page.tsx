"use client"
import FileUpload from "@/components/file-upload"
import Footer from "@/components/footer"
import Header from "@/components/header"
import ProtectedRoute from "@/components/protected-route"
import { UserName } from "@/hooks/use-username"

export default function Index() {
  const userName = UserName()
  return (
    <ProtectedRoute>
      <div className="min-h-7xl">
      <Header />
      <div>
      <h1 className="lg:pl-20 pl-6 text-2xl font-bold mb-6 pt-6">Bem-vindo, {userName?.split(" ", 1) } 🙂</h1>
      </div>
      <main className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold mb-6 pt-20">Upload de Arquivo</h1>
        <FileUpload />
          <Footer />
      </main>
      </div>
    </ProtectedRoute>
  )
}
