import FileUpload from '@/components/file-upload'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Upload de Arquivo</h1>
      <FileUpload />

      <div className="flex flex-col min-h-screen">
        <Footer />
      </div>
    </main>
  )
}
