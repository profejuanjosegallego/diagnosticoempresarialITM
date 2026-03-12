import { jsPDF } from "jspdf";
import logoItm from "../assets/logoitm.png";

export function generarReportePDF(datos, tipo) {
  return new Promise((resolve, reject) => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.setTextColor(1, 28, 91);
    doc.text("Informe de Diagnostico Empresarial", 15, 20);

    doc.setFontSize(12);
    doc.setTextColor(241, 152, 0);
    doc.text(`Tipo de valoracion: ${tipo}`, 15, 30);

    doc.setTextColor(0, 0, 0);
    let y = 40;

    doc.setFontSize(10);
    doc.text("Subcategoria", 15, y);
    doc.text("Resultado", 100, y);
    y += 10;

    Object.entries(datos).forEach(([subcategoria, valor]) => {
      doc.text(subcategoria, 15, y);
      doc.text(valor.toFixed(2).toString(), 100, y);
      y += 8;
    });

    y += 10;
    doc.setFontSize(12);
    doc.setTextColor(241, 152, 0);
    doc.text("Analisis de resultados:", 15, y);

    y += 10;
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);

    Object.entries(datos).forEach(([subcategoria, valor]) => {
      let texto = "";
      if (valor < 2) {
        texto = `Bajo desempeno en ${subcategoria}. Se recomienda revisar procesos y establecer planes de accion.`;
      } else if (valor < 3) {
        texto = `Desempeno medio en ${subcategoria}. Priorizar iniciativas para cerrar brechas.`;
      } else if (valor < 4) {
        texto = `Buen desempeno en ${subcategoria}. Consolidar y documentar practicas.`;
      } else {
        texto = `Excelente desempeno en ${subcategoria}. Mantener y usarlo como referencia.`;
      }

      const lineas = doc.splitTextToSize(texto, 180);
      lineas.forEach((linea) => {
        doc.text(linea, 15, y);
        y += 7;
      });

      y += 5;
      if (y > 250) {
        doc.addPage();
        y = 20;
      }
    });

    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const pageHeight = doc.internal.pageSize.height;
        const pageWidth = doc.internal.pageSize.width;
        const imgWidth = 90;
        const imgHeight = 25;
        const x = (pageWidth - imgWidth) / 2;
        const yLogo = pageHeight - 45;

        doc.addImage(img, "PNG", x, yLogo, imgWidth, imgHeight);

        const textoPie =
          "Proyecto desarrollado por la Facultad de Ciencias Economicas y Administrativas del ITM.";
        doc.setFontSize(10);
        doc.setTextColor(85, 85, 85);
        const textoDividido = doc.splitTextToSize(textoPie, 180);
        const yTexto = yLogo + imgHeight + 8;
        doc.text(textoDividido, pageWidth / 2, yTexto, { align: "center" });

        doc.save(`Reporte_${tipo.replace(/\s+/g, "_")}.pdf`);
        resolve();
      };
      img.onerror = () => {
        doc.save(`Reporte_${tipo.replace(/\s+/g, "_")}.pdf`);
        resolve();
      };
      img.src = logoItm;
    } catch {
      doc.save(`Reporte_${tipo.replace(/\s+/g, "_")}.pdf`);
      resolve();
    }
  });
}
