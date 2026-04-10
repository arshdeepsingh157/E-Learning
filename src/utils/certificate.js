import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export const downloadCertificatePdf = async ({ element, fileName }) => {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
  })

  const imageData = canvas.toDataURL('image/png')
  const pdf = new jsPDF('landscape', 'mm', 'a4')
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()

  pdf.addImage(imageData, 'PNG', 0, 0, pageWidth, pageHeight)
  pdf.save(fileName)
}
