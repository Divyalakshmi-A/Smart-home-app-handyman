const style = require('./invoice-style'); 

/**
 * Draws a table on a PDF document.
 * @param {object} doc - PDFKit document instance for rendering the PDF.
 * @param {Array<string>} headers - Array containing table header names.
 * @param {Array<object>} rowData - Array of objects representing each row in the table it can be service details or item details.
 * @param {number} startX - X-coordinate where the table should begin.
 * @param {number} startY - Y-coordinate where the table should begin.
 * @param {Array<number>} columnWidths - Array defining the width of each column in the table.
 * @param {object} keyMapping - Object mapping column headers to corresponding data keys in rowData.
 * @throws {Error} - Throws an error if an issue occurs during PDF generation.
 */
const drawTable = (doc, headers, rowData, startX, startY, columnWidths, keyMapping) => {
  try {
    // Check if rowData is valid (should be an array with at least one element)
    if (!Array.isArray(rowData) || rowData.length === 0) {
      // If no data is available, print "No items." in the PDF.
      doc.fontSize(style.secondaryFontSize)
        .fillColor(style.primaryColor)
        .text('No items.', startX, startY);
      return;
    }

    // Set a fixed height for each row.
    const rowHeight = 25;
    
    // Calculate the total table width by summing all column widths.
    const tableWidth = columnWidths.reduce((sum, width) => sum + width, 0);

    // Draw table header background
    doc.fillColor(style.primaryColor) 
    // Create a filled rectangle for the header row
      .rect(startX, startY, tableWidth, rowHeight) 
      // Apply the fill color
      .fill(); 

    // Draw table headers (column names)
    doc.fontSize(11).fillColor(style.secondaryColor); 
    
    /**
     * Iterate over each header
     * Calculate the X position of the header by summing widths of previous columns.
     * Render the header text at the calculated position.
     * Column offset means the total width of all columns before the current column used to calculate the X position.
     * Constrain text width to column width.
     */
    headers.forEach((header, columnIndex) => {
      const columnOffset = columnWidths.slice(0, columnIndex).reduce((sum, width) => sum + width, 0);
      doc.text(header, startX + columnOffset + 5, startY + 5, { 
        'width':columnWidths[columnIndex],
        'align':'left'
      });
    });

    // Set Y-position for first row after the header.
    let currentY = startY + rowHeight; 

    // Draw table rows (data entries)
    rowData.forEach(row => {
      let maxRowHeight = 0; 

      // Iterate over each header to fetch corresponding data
      headers.forEach((header, columnIndex) => {
        const key = keyMapping[header];
        const value = row[key] !== undefined ? row[key].toString() : ''; 
        
        columnWidths.slice(0, columnIndex).reduce((sum, width) => sum + width, 0);

        // Measure the text height dynamically for the current value
        const textHeight = doc.heightOfString(value, {'width':columnWidths[columnIndex]});
        maxRowHeight = Math.max(maxRowHeight, textHeight);
      });

      // Adjust the row height based on the tallest text in the row
      const dynamicRowHeight = Math.max(rowHeight, maxRowHeight + 10); 
      // Draw a rectangle for each row (creates table borders)
      doc.fillColor(style.primaryColor)
        .rect(startX, currentY, tableWidth, dynamicRowHeight)
        .stroke();

      /**
       * Iterate over each header to fetch corresponding data
       * KeyMapping is used to map the value to corresponding column.
       */
      headers.forEach((header, columnIndex) => {
        const key = keyMapping[header];
        // Convert value to string
        const value = row[key] !== undefined ? row[key].toString() : ''; 
        const columnOffset = columnWidths.slice(0, columnIndex).reduce((sum, width) => sum + width, 0);
        
        // Render the value at the calculated position
        doc.text(value, startX + columnOffset + 5, currentY + 5, { 
          'width':columnWidths[columnIndex], 
          'align':'left' 
        });
      });

      // Move Y-position to the next row, adjusting for dynamic height.
      currentY += dynamicRowHeight;
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Error in drawTable:', error); 
    throw error;
  }
};


/**
 * Generates the invoice table with service and itemized details.
 * @param {object} doc - PDFKit document instance where the table will be drawn.
 * @param {object} storedInvoiceDetails - Object containing service details (duration, price per hour, etc.).
 * @param {Array<object>} invoiceItemsDetails - Array of objects representing itemized invoice details (item name, quantity, unit cost).
 * @throws {Error} - Throws an error if PDF generation fails.
 */
const generateTable = async (doc, storedInvoiceDetails, invoiceItemsDetails) => {
  try {
    // Service summary section title
    doc.moveDown(2)
      .fontSize(style.primaryFontSize)
      .font(style.primaryFont)
      .fillColor(style.primaryColor)
      .text('Service Summary')
      .moveDown();

    // Service data for the table
    const serviceData = storedInvoiceDetails && Object.keys(storedInvoiceDetails).length > 0
      ? [{
        // Get duration or use 'N/A' if missing.
        'duration':storedInvoiceDetails?.duration || 'N/A', 
        'baseRate':storedInvoiceDetails?.price_per_hour || 0, 
        'total':`$${parseFloat((storedInvoiceDetails?.duration || 0) * (storedInvoiceDetails?.price_per_hour || 0)).toFixed(2)}` 
      }]
      : []; 

    // Service summary table passing the service data, x position, y position, column widths, and key mapping
    doc.moveDown(0.2);
    drawTable(doc, ['Duration', 'Base Rate', 'Total'], serviceData, 50, doc.y - 15, [250, 150, 100], {
      'Duration':'duration',
      'Base Rate':'baseRate',
      'Total':'total'
    });

    // Item summary section title
    doc.moveDown(2)
      .fontSize(style.primaryFontSize)
      .font(style.primaryFont)
      .fillColor(style.primaryColor)
      .text('Item Summary', 50)
      .moveDown();

    // Item data for the table
    const itemData = Array.isArray(invoiceItemsDetails) && invoiceItemsDetails.length > 0
      ? invoiceItemsDetails.map(item => ({
        'item':item?.item_name || 'N/A', 
        'qty':item?.quantity || 0, 
        'price':item?.unit_cost || 0, 
        'total':`$${parseFloat((item?.quantity || 0) * (item?.unit_cost || 0)).toFixed(2)}` 
      }))
      : []; 

    // Item summary table passing the item data, x position, y position, column widths, and key mapping
    doc.moveDown(0.2);
    drawTable(doc, ['Item', 'Qty', 'Unit Cost', 'Total'], itemData, 50, doc.y - 15, [300, 60, 60, 80], {
      'Item':'item',
      'Qty':'qty',
      'Unit Cost':'price',
      'Total':'total'
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Error in generateTable:', error); 
    throw error; 
  }
};

module.exports = {generateTable};
