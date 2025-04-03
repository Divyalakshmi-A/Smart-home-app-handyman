const style = require('./invoice-style');

/**
 * Draws a table on a PDF document.
 * @param {object} doc - PDFKit document instance.
 * @param {Array<string>} headers - Array of table header names.
 * @param {Array<object>} data - Array of objects representing table rows.
 * @param {number} startX - X-coordinate for table start.
 * @param {number} startY - Y-coordinate for table start.
 * @param {Array<number>} columnWidths - Array of column widths.
 * @param {object} keyMapping - Object mapping headers to data keys.
 * @throws {Error} - Throws an error if the PDF generation fails
 */
const drawTable = (doc, headers, rowData, startX, startY, columnWidths, keyMapping) => {
  try {
    if (!Array.isArray(rowData) || rowData.length === 0) {
      doc.fontSize(style.secondaryFontSize).fillColor(style.primaryColor).text('No items.', startX, startY);
      return;
    }

    const rowHeight = 20;
    const tableWidth = columnWidths.reduce((sum, width) => sum + width, 0);

    // Draw Headers
    doc.fillColor(style.primaryColor) 
      .rect(startX, startY, tableWidth, rowHeight)
      .fill();

    doc.fontSize(10).fillColor(style.secondaryColor);
    headers.forEach((header, columnIndex) => {
      const columnOffset = columnWidths.slice(0, columnIndex).reduce((sum, width) => sum + width, 0);
      doc.text(header, startX + columnOffset + 5, startY + 5, { 
        'width':columnWidths[columnIndex], 
        'align':'left' 
      });
    });

    // Draw Rows
    let currentY = startY + rowHeight;

    rowData.forEach(row => {
      doc.fillColor(style.primaryColor) 
        .rect(startX, currentY, tableWidth, rowHeight)
        .stroke();

      headers.forEach((header, columnIndex) => {
        const key = keyMapping[header];
        const value = row[key] !== undefined ? row[key].toString() : '';
        const columnOffset = columnWidths.slice(0, columnIndex).reduce((sum, width) => sum + width, 0);
      
        doc.text(value, startX + columnOffset + 5, currentY + 5, { 
          'width':columnWidths[columnIndex], 
          'align':'left' 
        });
      });

      currentY += rowHeight;
    });
  } catch (error) {
  // eslint-disable-next-line no-console
    console.log('Error in drawTable', error);
    throw error;
  }
};

/**
 * Table content for invoice
 * @param {object} doc - PDFKit document instance. 
 * @param {Object} storedInvoiceDetails - It contains duration, price_per_hour and due_date
 * @param {Array} invoiceItemsDetails - It contains item_name, quantity and unit_cost
 * @throws {Error} - Throws an error if the PDF generation fails
 */
const generateTable = async (doc, storedInvoiceDetails, invoiceItemsDetails) => {
  try {
  // Service Data Table
    doc.moveDown(2).fontSize(style.primaryFontSize).font(style.primaryFont).fillColor(style.primaryColor).text('Service Summary').moveDown();
    
    const serviceData = storedInvoiceDetails && Object.keys(storedInvoiceDetails).length > 0
      ? [{
        'duration':storedInvoiceDetails?.duration || 'N/A',
        'baseRate':storedInvoiceDetails?.price_per_hour || 0,
        'total':`$${(storedInvoiceDetails?.duration || 0) * (storedInvoiceDetails?.price_per_hour || 0)}`
      }]
      : [];

    drawTable(doc, ['Duration', 'Base Rate', 'Total'], serviceData, 50, doc.y - 15, [150, 150, 100], {
      'Duration':'duration',
      'Base Rate':'baseRate',
      'Total':'total'
    });

    // Itemized Summary Title (Ensure text color is primary for visibility)
    doc.moveDown(2).fontSize(style.primaryFontSize).font(style.primaryFont).fillColor(style.primaryColor).text('Item Summary', 50).moveDown();
  
    const itemData = Array.isArray(invoiceItemsDetails) && invoiceItemsDetails.length > 0
      ? invoiceItemsDetails.map(item => ({
        'item':item?.item_name || 'N/A',
        'qty':item?.quantity || 0,
        'price':item?.unit_cost || 0,
        'total':`$${(item?.quantity || 0) * (item?.unit_cost || 0)}`
      }))
      : [];

    drawTable(doc, ['Item', 'Qty', 'Unit Cost', 'Total'], itemData, 50, doc.y - 15, [150, 50, 100, 100], {
      'Item':'item',
      'Qty':'qty',
      'Unit Cost':'price',
      'Total':'total'
    });
  } catch (error) {
  // eslint-disable-next-line no-console
    console.log('Error in generateTable', error);
    throw error;
  }
};

module.exports = {generateTable};
