import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ErrorRecord, Project, Tag } from '@/types';

export function exportToCSV(records: ErrorRecord[], project: Project, tags: Tag[]) {
  const headers = project.fields
    .filter(field => field.type !== 'file') // Exclude file fields from CSV
    .map(field => field.label);
  
  headers.push('Data de Criação', 'Data de Atualização');

  const csvData = records.map(record => {
    const row = project.fields
      .filter(field => field.type !== 'file')
      .map(field => {
        if (field.type === 'tags' && record[field.key]) {
          const recordTags = tags.filter(tag => record[field.key]?.includes(tag.id));
          return recordTags.map(tag => tag.name).join(', ');
        }
        return record[field.key] || '';
      });
    
    row.push(
      record.createdAt.toLocaleDateString('pt-BR'),
      record.updatedAt.toLocaleDateString('pt-BR')
    );
    
    return row;
  });

  const csvContent = [headers, ...csvData]
    .map(row => row.map(cell => `"${cell.toString().replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `registros_${project.name.toLowerCase()}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToPDF(records: ErrorRecord[], project: Project, tags: Tag[]) {
  const doc = new jsPDF('landscape');
  
  // Title
  doc.setFontSize(20);
  doc.setTextColor(89, 28, 135); // Purple color
  doc.text(`Relatório de Registros - ${project.name}`, 20, 20);
  
  // Subtitle
  doc.setFontSize(12);
  doc.setTextColor(100, 100, 100);
  doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}`, 20, 30);
  doc.text(`Total de registros: ${records.length}`, 20, 40);

  // Prepare table data
  const headers = project.fields
    .filter(field => field.type !== 'file' && field.type !== 'textarea') // Exclude complex fields
    .map(field => field.label);
  
  headers.push('Data de Criação');

  const tableData = records.map(record => {
    const row = project.fields
      .filter(field => field.type !== 'file' && field.type !== 'textarea')
      .map(field => {
        if (field.type === 'tags' && record[field.key]) {
          const recordTags = tags.filter(tag => record[field.key]?.includes(tag.id));
          return recordTags.map(tag => tag.name).join(', ');
        }
        const value = record[field.key];
        if (typeof value === 'string' && value.length > 50) {
          return value.substring(0, 47) + '...';
        }
        return value || '';
      });
    
    row.push(record.createdAt.toLocaleDateString('pt-BR'));
    return row;
  });

  // Generate table
  autoTable(doc, {
    head: [headers],
    body: tableData,
    startY: 50,
    theme: 'grid',
    styles: {
      fontSize: 8,
      cellPadding: 3,
      overflow: 'linebreak',
      valign: 'middle'
    },
    headStyles: {
      fillColor: [89, 28, 135], // Purple header
      textColor: [255, 255, 255],
      fontStyle: 'bold'
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252] // Light gray
    },
    columnStyles: {
      0: { cellWidth: 'auto' },
    },
    margin: { left: 10, right: 10 },
    tableWidth: 'auto',
    pageBreak: 'auto'
  });

  // Add detailed records section if there are textarea fields
  const textareaFields = project.fields.filter(field => field.type === 'textarea');
  if (textareaFields.length > 0 && records.length <= 10) { // Only for small datasets
    let currentY = (doc as any).lastAutoTable.finalY + 20;
    
    doc.setFontSize(14);
    doc.setTextColor(89, 28, 135);
    doc.text('Detalhes Completos dos Registros', 20, currentY);
    currentY += 15;

    records.forEach((record, index) => {
      if (currentY > 250) { // Start new page if needed
        doc.addPage();
        currentY = 20;
      }

      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.text(`Registro ${index + 1}:`, 20, currentY);
      currentY += 10;

      // Show primary field value
      const primaryField = project.fields[0];
      if (primaryField && record[primaryField.key]) {
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(`${primaryField.label}: ${record[primaryField.key]}`, 25, currentY);
        currentY += 8;
      }

      // Show textarea fields
      textareaFields.forEach(field => {
        if (record[field.key]) {
          doc.setFontSize(10);
          doc.setTextColor(89, 28, 135);
          doc.text(`${field.label}:`, 25, currentY);
          currentY += 6;
          
          doc.setTextColor(0, 0, 0);
          const splitText = doc.splitTextToSize(record[field.key], 240);
          doc.text(splitText, 25, currentY);
          currentY += splitText.length * 5 + 5;
        }
      });
      
      currentY += 10;
    });
  }

  // Save the PDF
  doc.save(`registros_${project.name.toLowerCase()}_${new Date().toISOString().split('T')[0]}.pdf`);
}