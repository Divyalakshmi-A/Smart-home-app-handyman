const design = require('./invoice-design');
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
      doc.fontSize(design.secondaryFontSize).fillColor(design.primaryColor).text('No items.', startX, startY);
      return;
    }

    const rowHeight = 20;
    const tableWidth = columnWidths.reduce((sum, width) => sum + width, 0);

    // Draw Headers
    doc.fillColor(design.secondaryColor)
      .rect(startX, startY, tableWidth, rowHeight)
      .fill(design.secondaryColor);

    doc.fontSize(10).fillColor(design.secondaryColor);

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
      doc.fillColor(design.primaryColor)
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
 * @param {Object} invoiceDetailsInfo - It contains duration, price_per_hour and due_date
 * @param {Array} invoiceItemsDetails - It contains item_name, quantity and unit_cost
 * @throws {Error} - Throws an error if the PDF generation fails
 */
const generateTable = async (doc, invoiceDetailsInfo, invoiceItemsDetails) => {
  try {
  // Service Data Table
    const serviceData = invoiceDetailsInfo && Object.keys(invoiceDetailsInfo).length > 0
      ? [{
        'duration':invoiceDetailsInfo?.duration || 'N/A',
        'baseRate':invoiceDetailsInfo?.price_per_hour || 0,
        'total':`$${(invoiceDetailsInfo?.duration || 0) * (invoiceDetailsInfo?.price_per_hour || 0)}`
      }]
      : [];

    // Item Data Table
    const itemData = Array.isArray(invoiceItemsDetails) && invoiceItemsDetails.length > 0
      ? invoiceItemsDetails.map(item => ({
        'item':item?.item_name || 'N/A',
        'qty':item?.quantity || 0,
        'price':item?.unit_cost || 0,
        'total':`$${(item?.quantity || 0) * (item?.unit_cost || 0)}`
      }))
      : [];

    // Service Summary Table
    doc.moveDown(2).fontSize(design.primaryFontSize).font(design.primaryFont).fillColor(design.secondaryColor).text('Service Summary').moveDown();
    drawTable(doc, ['Duration', 'Base Rate', 'Total'], serviceData, 50, doc.y - 15, [150, 150, 100], {
      'Duration':'duration',
      'Base Rate':'baseRate',
      'Total':'total'
    });

    // Itemized Details Table
    doc.moveDown(2).fontSize(design.primaryFontSize).font(design.primaryFont).fillColor(design.secondaryColor).text('Item Summary', 50).moveDown();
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
