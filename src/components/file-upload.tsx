'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { FileText, UploadCloud, X } from 'lucide-react'
import { Button } from './ui/button'

export default function FileUpload() {
  const [file, setFile] = useState<File | null>(null)
  const [progress, setProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const handleUpload = async (selectedFile: File) => {
    setUploading(true)
    setUploadSuccess(false)

    const formData = new FormData()
    formData.append('file', selectedFile)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Erro ao enviar o arquivo')
      }

      setUploadSuccess(true)
    } catch (error) {
      console.error(error)
    } finally {
      setUploading(false)
    }
  }

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (
      acceptedFiles.length > 0 &&
      acceptedFiles[0].type ===
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ) {
      const selectedFile = acceptedFiles[0]
      setFile(selectedFile)
      setProgress(0)
      handleUpload(selectedFile)
    }
  }, [])
  console.log('file', file)

  const removeFile = () => {
    setFile(null)
    setProgress(0)
    setUploading(false)
    setUploadSuccess(false)
  }

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': [
        '.xlsx',
      ],
    },
    multiple: false,
  })

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <div
        {...getRootProps()}
        className="w-full max-w-lg p-6 border-2 border-dashed border-border outline-ring/50 rounded-lg text-center cursor-pointer bg-gray-100 hover:bg-gray-200"
      >
        <input {...getInputProps()} />
        <UploadCloud className="mx-auto text-gray-500" size={40} />
        <p className="mt-2 text-gray-700">
          Selecione um arquivo ou arraste pra cá.
        </p>
        <p className="text-sm text-gray-500">Formato aceito: .xlsx</p>
        <Button variant="outline"  className="mt-2 px-4 py-2 text-gray-700 rounded-md hover:bg-accent hover:text-white">
          Selecionar
        </Button>
      </div>

      {file && (
        <div className="w-full max-w-lg p-4 bg-green-100 border border-green-300 rounded-lg">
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
            <button
              onClick={removeFile}
              className="text-gray-500 hover:text-red-500"
            >
              <X size={16} />
            </button>
          </div>

          <div className="w-full mt-2 bg-gray-300 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: uploading ? '50%' : '100%' }}
            />
          </div>
          <p className="text-xs text-gray-600 mt-1">
            {uploading
              ? 'Enviando...'
              : uploadSuccess
              ? 'Upload completo!'
              : 'Erro no upload'}
          </p>
        </div>
      )}
    </div>
  )
}
