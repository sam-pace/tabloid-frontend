"use client"

import { useCallback, useState } from "react"
import { useDropzone, FileRejection, DropEvent } from "react-dropzone"
import { FileText, UploadCloud, X } from "lucide-react"
import { Button } from "./ui/button"
import { useToast } from "@/hooks/use-toast"
import { parseCookies } from "nookies"
import ErrorModal from "./error-modal"
import { env } from "@/env"

export default function FileUpload() {
  const [file, setFile] = useState<File | null>(null)
  const [progress, setProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [uploadError, setUploadError] = useState(false)
  const [errorDetails, setErrorDetails] = useState<any>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [uploadMessage, setUploadMessage] = useState("Aguardando envio")
  const { error, success } = useToast()

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleUpload = async (selectedFile: File) => {
    setUploading(true)
    setUploadSuccess(false)
    setUploadError(false)
    setErrorDetails(null)
    setUploadMessage("Aguardando envio")

    const API_URL = env.NODE_ENV === "development" ? "https://tabloid-automation-api-809550202314.us-central1.run.app/products/upload" : "https://tabloid-api-prod.marche.com.br/products/upload"
    const formData = new FormData()
    formData.append("file", selectedFile)

    try {
      const cookies = parseCookies()
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cookies.token}`,
        },
        body: formData,
      })

      const data = await response.json()

      if (response.status === 400) {
        setUploadError(true)
        setUploadMessage("Erro no upload")
        setErrorDetails(data.details)
        console.log("caiu no if 400")
        error("Erro ao enviar o arquivo")
        return
      }

      if (response.status === 500) {
        setUploadError(true)
        setErrorDetails(null)
        setUploadMessage("Erro desconhecido")
        error("Falha ao enviar arquivo. Erro interno")
        return
      }

      setUploadSuccess(true)
      setUploadMessage("Upload completo!")
      success("Código de acesso o para seu email")
    } catch (err) {
      setUploadError(true)
      setUploadMessage("Erro no upload")
      error(err instanceof Error ? err.message : "Erro interno")
    } finally {
      setUploading(false)
    }
  }


  const onDrop = useCallback((acceptedFiles: File[], fileRejections: FileRejection[], event: DropEvent) => {
    if (fileRejections.length > 0) {
      error("Formato inválido. Apenas arquivos .xlsx são permitidos.")
      return
    }

    if (acceptedFiles.length > 0) {
      const selectedFile = acceptedFiles[0]

      if (
        selectedFile.type !== "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
        !selectedFile.name.endsWith(".xlsx")
      ) {
        error("Formato inválido. Apenas arquivos .xlsx são permitidos.")
        return
      }

      if (selectedFile.size > 1 * 1024 * 1024) {
        error("O arquivo deve ter no máximo 1MB.")
        return
      }

      setFile(selectedFile)
      setProgress(0)
      handleUpload(selectedFile)
    }
  }, [error, handleUpload])

  const removeFile = () => {
    setFile(null)
    setProgress(0)
    setUploading(false)
    setUploadSuccess(false)
    setUploadError(false)
    setErrorDetails(null)
    setUploadMessage("Aguardando envio")
  }

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
    },
    multiple: false,
  })

  return (
    <div className="gap-4 p-6">
      <div
        {...getRootProps()}
        className={`flex flex-col items-center justify-center lg:w-[600] lg:h-[400] p-6 border-1 border-dashed rounded-lg text-center cursor-pointer
        ${uploadError ? "border-red-500 outline-red-500" : file ? "border-green-500" : "border-border outline-ring/50 hover:bg-green-100 dark:hover:bg-gray-950"}`}
      >
        <input {...getInputProps()} />
        <UploadCloud className="mx-auto" size={40} />
        <p className="mt-2">Selecione um arquivo ou arraste pra cá.</p>
        <p className="text-sm">Formato aceito: <strong>.xlsx</strong></p>
        <Button variant="outline" className="mt-2 px-4 py-2 text-gray-700 rounded-md hover:bg-accent hover:text-white">
          Selecionar
        </Button>
      </div>
      {file && (
        <div className={`lg:w-[600] p-4 pt-6 mt-4 border ${uploadError ? "bg-red-100 border-red-500 dark:bg-gray-950" : "bg-green-100 border-green-300 dark:bg-gray-950"} rounded-lg dark:bg-gray-950`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="text-green-600" />
              <div>
                <p className="text-sm font-medium">{file.name}</p>
                <p className="text-xs text-gray-500">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
            <button onClick={removeFile} className="text-gray-500 hover:text-red-500">
              <X size={16} />
            </button>
          </div>

          <div className="w-full mt-2 bg-gray-300 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${uploadError ? "bg-red-500" : "bg-green-500"}`}
              style={{
                width: uploading ? "50%" : uploadSuccess ? "100%" : uploadError ? "100%" : "0%",
              }}
            />
          </div>
          <p className="text-xs text-gray-600 mt-1">
            {uploadMessage}
          </p>

          {uploadError && errorDetails && (
            <Button
              onClick={() => setModalOpen(true)}
              className="mt-3 w-full bg-red-500 text-white hover:bg-red-600"
            >
              Ver erro detalhadamente
            </Button>
          )}
        </div>
      )}

{modalOpen && errorDetails && (
  <ErrorModal errors={errorDetails} onClose={() => setModalOpen(false)} open={modalOpen} />
)}

    </div>
  )
}
