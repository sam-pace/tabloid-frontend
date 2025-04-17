"use client"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export function Disclaimer() {
  return (
    <Accordion type="single" collapsible className="lg:w-[300] lg:p-0 items-center rounded-lg dark:bg-gray-900 bg-gray-100">
      <AccordionItem value="manual">
        <AccordionTrigger className="pr-20">Passo a passo</AccordionTrigger>
        <AccordionContent>
          <ol className="list-decimal text-justify p-8 space-y-5 border-2 border-gray-300 dark:border-gray-700 rounded-lg">
            <li><strong>Fazer o Upload da Planilha:</strong><br/>Arraste a planilha para a área de upload no aplicativo.</li>
            <li><strong>Processamento do Arquivo:</strong><br/>O sistema processará os dados enviados.</li>
            <li><strong>Recebimento do Código:</strong><br/>Um código de acesso será enviado ao marketing@marche.com.br para acessar o plugin do figma.</li>
            <li><strong>Tratamento de Erros:</strong><br/>Se houver erros na planilha, clique em &quot;Ver erros detalhadamente&quot; para verificar as correções necessárias.</li>
          </ol>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
