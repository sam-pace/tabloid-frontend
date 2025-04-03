"use client"
import { Disclaimer } from "@/components/disclaimer"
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
          <section className="lg:pl-20 w-100 max-w-2xl px-6 absolute">
            <Disclaimer />
          </section>
      </div>
      <main className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold mb-6 pt-20">Upload de Arquivo</h1>
        <section className="text-center w-full max-w-2xl px-6">
            <p className="text-lg mb-6">
              Caso ainda não tenha a planilha, você pode obtê-la <a href="https://storage.googleapis.com/st-marche-example-files/COTISTA%20MAR_T1.xlsx" className="text-blue-500">aqui</a>.
            </p>
          </section>
        <FileUpload />
          <Footer />
      </main>
      </div>
    </ProtectedRoute>
  )
}
