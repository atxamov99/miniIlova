// Export Utilities
export const ExportService = {
  exportToCSV: (data, filename = 'export.csv') => {
    if (!Array.isArray(data) || data.length === 0) return;
    
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row =>
        headers.map(header => {
          const value = row[header];
          return typeof value === 'string' && value.includes(',')
            ? `"${value}"`
            : value;
        }).join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  },

  exportToJSON: (data, filename = 'export.json') => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  },

  exportToPDF: (html, filename = 'export.pdf') => {
    const printWindow = window.open('', '', 'height=600,width=900');
    printWindow.document.write(`
      <html>
        <head>
          <title>${filename}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>${html}</body>
      </html>
    `);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  },

  generateSalesReport: (sales, fmt) => {
    const html = `
      <h2>Sotuvlar Hisoboti</h2>
      <p><strong>Sana:</strong> ${new Date().toLocaleDateString('uz-UZ')}</p>
      <table>
        <tr>
          <th>Mahsulot</th>
          <th>Miqdor</th>
          <th>Narxi</th>
          <th>Jami</th>
          <th>Foyda</th>
          <th>Sana</th>
        </tr>
        ${sales.map(s => `
          <tr>
            <td>${s.productName}</td>
            <td>${s.qty}</td>
            <td>${fmt(s.total / s.qty)}</td>
            <td>${fmt(s.total)}</td>
            <td>${fmt(s.profit)}</td>
            <td>${s.date}</td>
          </tr>
        `).join('')}
      </table>
    `;
    return html;
  },
};
