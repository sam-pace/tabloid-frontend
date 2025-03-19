import FileUpload from '@/components/file-upload'
import Footer from '@/components/footer'
import Header from '@/components/header'
import ProtectedRoute from '@/components/protected-route'
import { getUserName } from '@/hooks/use-username'

export default function Home() {
  const userName = getUserName()
  console.log(userName)
  return (
    <ProtectedRoute>
      <div className="min-h-7xl">
      <Header />
      <main className="flex flex-col items-center justify-center min-h-screen">
      <h1>Bem-vindo, {userName}</h1>
        <h1 className="text-2xl font-bold mb-6 pt-20">Upload de Arquivo</h1>
        <FileUpload />
          <Footer />
      </main>
      </div>
    </ProtectedRoute>
  )
}
