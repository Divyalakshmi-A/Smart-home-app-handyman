const PDFDocument = require('pdfkit');

/**
 * Generates a PDF invoice based on the provided invoice data.
 * @param {object} invoice - The invoice data contains the booking details
 * @param {Array} invoiceItemsDetails - List of invoice items, including item name, quantity, and unit cost
 * @param {Object} invoiceDetailsInfo - Service-related details such as duration, price per hour, and due date
 * @param {number} totalDurationPrice - The total duration price
 * @param {number} totalItemCost - The total item cost
 * @param {number} totalAmount - The total amount 
 * @returns {Buffer} - The generated PDF buffer
 * @throws {Error} - Throws an error if the PDF generation fails
 */
const generatePDF = async (invoice, invoiceItemsDetails, invoiceDetailsInfo, totalDurationPrice, totalItemCost, totalAmount) => {
  try {
    // Check if invoice data is provided
    if (!invoice) throw {'status':400, 'message':'Invoice data not provided'};

    // Check if booking data is available
    const booking = invoice?.services?.[0]?.bookings?.[0];
    if (!booking) throw {'status':400, 'message':'Booking not found'};

    // Create a new PDF document
    const doc = new PDFDocument({'size':'A4', 'margin':50});

    // Buffer to store the generated PDF
    const buffers = [];

    // Add data event listener to capture PDF data chunks and store them
    doc.on('data', (chunk) => buffers.push(chunk));
    // eslint-disable-next-line no-console
    doc.on('end', () => console.log('PDF generation completed'));

    // Header
    doc.fontSize(20).fillColor('#000000').text('SUMATO CONNECT', {'align':'left'});

    // Contact Details Section
    doc.fontSize(10).fillColor('#000000')
      .text('sumatoconnect@gmail.com', {'align':'right'})
      .moveDown();

    // Handyman Info Section
    doc.fontSize(12).text('From:', {'bold':true}).moveDown(0.3)
      .fontSize(10)
      .text(`${invoice?.first_name || ''} ${invoice?.last_name|| ''}`)
      .text(`${invoice?.email_id || ''}`)
      .text(`${invoice?.contact_number || ''}`)
      .text(`${invoice?.alternate_contact_number || ''}`)
      .moveDown();

    // User Info Section
    doc.fontSize(12).text('To:', {'bold':true}).moveDown(0.3)
      .fontSize(10)
      .text(`${booking.user.first_name || ''} ${booking.user.last_name  || ''}`)
      .text(`${booking.user.email_id || ''}`)
      .text(`${booking.user.contact_number || ''}`)
      .text(`${booking?.user?.alternate_contact_number || ''}`)
      .moveDown();

    // Draw Table Function
    const drawTable = (doc, headers, data, startX, startY, columnWidths, keyMapping) => {

      // Check if data is provided  
      if (!Array.isArray(data) || data.length === 0) {
        doc.fontSize(10).fillColor('#000000').text('No data available.', startX, startY);
        return;
      }
    
      // Set row height
      const rowHeight = 20;
    
      // Draw Headers
      doc.fillColor('#ffffff').rect(startX, startY, columnWidths.reduce((a, b) => a + b), rowHeight).fill('#000000');
      doc.fontSize(10).fillColor('#ffffff');
    
      // Align Headers 
      headers.forEach((header, i) => {
        doc.text(header, startX + columnWidths.slice(0, i).reduce((a, b) => a + b, 0) + 5, startY + 5, { 
          'width':columnWidths[i], 
          'align':'left' 
        });
      });
    
      // Draw Rows
      let y = startY + rowHeight;
    
      // Loop through data and draw rows
      data.forEach(row => {
        doc.fillColor('#000000').rect(startX, y, columnWidths.reduce((a, b) => a + b), rowHeight).stroke();
    
        // Align Rows based on headers
        headers.forEach((header, i) => {
          const key = keyMapping[header];
          const value = row[key] !== undefined ? row[key].toString() : '';
          doc.text(value, startX + columnWidths.slice(0, i).reduce((a, b) => a + b, 0) + 5, y + 5, { 
            'width':columnWidths[i], 
            'align':'left' 
          });
        });
        y += rowHeight;
      });
    };

    // Service table data 
    const serviceData = invoiceDetailsInfo
      ? [{
        'duration':invoiceDetailsInfo?.duration || 'null',
        'baseRate':invoiceDetailsInfo?.price_per_hour || 0,
        'total':`$ ${invoiceDetailsInfo?.total_amount}` || 0
      }]
      : [];
  

    // Item table data
    const itemData = Array.isArray(invoiceItemsDetails)
      ? invoiceItemsDetails.map(item => ({
        'item':item?.item_name || 'null',
        'qty':item?.quantity || 0,
        'price':item?.unit_cost || 0,
        'total':`$ ${item?.quantity * item?.unit_cost}` || 0
      }))
      : [];
  

    // Service Summary Table
    doc.moveDown(2).fontSize(12).font('Helvetica').fillColor('#000000').text('Service Summary').moveDown();
    // Write the table using the drawTable function
    drawTable(doc, ['Duration', 'Base Rate', 'Total'], serviceData, 50, doc.y-15, [150, 150, 100], {
      'Duration':'duration',
      'Base Rate':'baseRate',
      'Total':'total'
    });

    // Itemized Details Table
    doc.moveDown(2).fontSize(12).font('Helvetica').fillColor('#000000').text('Item Summary', 50).moveDown();
    // Write the table using the drawTable function
    drawTable(doc, ['Item', 'Qty', 'Unit Cost', 'Total'], itemData, 50, doc.y-15, [150, 50, 100, 100], {
      'Item':'item',
      'Qty':'qty',
      'Unit Cost':'price',
      'Total':'total'
    });

    doc.moveDown(7);
    // Total Section
    const serviceTotal = totalDurationPrice;
    const itemTotal = totalItemCost;
    const grandTotal =totalAmount;


    // Set starting positions
    const labelX = 400;
    const valueX = 500;

    // Add a line break
    doc.y-= 30;

    // Right side: Totals of service and items
    doc.moveDown(2);
    doc.fontSize(10)
    // Align the text to the right of the page using the labelX variable
      .text('Item Total', labelX-27, doc.y)
      .text(`$${itemTotal.toFixed(2)}`, valueX, doc.y-12, {'align':'right'});

    doc.moveDown(0.5);
    doc.fontSize(10)
      .text('Service Total', labelX-27, doc.y)
      .text(`$${serviceTotal.toFixed(2)}`, valueX, doc.y-12, {'align':'right'});

    doc.moveDown(0.5).fontSize(5).text('------------------------------------------------------------------------------------------------------', labelX-27, doc.y-5);


    doc.moveDown(0.5);
    doc.fontSize(10).fillColor('#000000').font('Helvetica-Bold')
      .text('Total', labelX-27, doc.y, {'bold':true})
      .text(`$${grandTotal.toFixed(2)}`, valueX-5, doc.y-12, {'align':'right'}, {'bold':true});

    doc.moveDown(0.5).fontSize(5).text('------------------------------------------------------------------------------------------------------', labelX-27, doc.y-5);

    // Left side: Thank you message
    doc.moveDown(7);
    doc.fontSize(10).font('Helvetica')
      .text('Thank you for your business.', 50, doc.y+50, {'bold':false});
      
    // End the PDF  
    doc.end();

    // Return the PDF buffer
    return new Promise((resolve, reject) => {
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', (error) => reject(error));
    });

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error generating PDF:', error);
    throw error;
  }
};

module.exports = {generatePDF};
