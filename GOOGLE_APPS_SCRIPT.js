/**
 * Google Apps Script for Portfolio Contact Form & Resume Downloads
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to https://script.google.com
 * 2. Create a new project
 * 3. Paste this entire code
 * 4. Click "Deploy" → "New deployment"
 * 5. Select "Web app"
 * 6. Set "Execute as" to "Me"
 * 7. Set "Who has access" to "Anyone"
 * 8. Click "Deploy" and copy the Web App URL
 * 9. Add URL to your .env.local: NEXT_PUBLIC_GOOGLE_SCRIPT_URL=your_url_here
 * 
 * SPREADSHEET COLUMNS (will be auto-created):
 * A: Timestamp
 * B: Name
 * C: Email
 * D: Phone
 * E: Company
 * F: Budget
 * G: Message
 * H: Source (Contact Form / Resume Download)
 * I: Status (for your tracking)
 */

// Replace with your Google Sheet ID (from the URL)
// Example: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
const SHEET_ID = 'YOUR_SHEET_ID_HERE';
const SHEET_NAME = 'Contact Submissions';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Open the spreadsheet
    let spreadsheet;
    try {
      spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    } catch (error) {
      // If sheet doesn't exist, create one
      spreadsheet = SpreadsheetApp.create('Portfolio Contact Form');
      Logger.log('Created new spreadsheet: ' + spreadsheet.getUrl());
    }
    
    // Get or create the sheet
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      // Add headers
      sheet.getRange(1, 1, 1, 9).setValues([[
        'Timestamp',
        'Name', 
        'Email',
        'Phone',
        'Company',
        'Budget',
        'Message',
        'Source',
        'Status'
      ]]);
      // Format header row
      sheet.getRange(1, 1, 1, 9)
        .setFontWeight('bold')
        .setBackground('#4285f4')
        .setFontColor('#ffffff');
      // Freeze header row
      sheet.setFrozenRows(1);
      // Set column widths
      sheet.setColumnWidth(1, 180); // Timestamp
      sheet.setColumnWidth(2, 150); // Name
      sheet.setColumnWidth(3, 200); // Email
      sheet.setColumnWidth(4, 120); // Phone
      sheet.setColumnWidth(5, 150); // Company
      sheet.setColumnWidth(6, 120); // Budget
      sheet.setColumnWidth(7, 300); // Message
      sheet.setColumnWidth(8, 120); // Source
      sheet.setColumnWidth(9, 100); // Status
    }
    
    // Format timestamp
    const timestamp = data.timestamp 
      ? new Date(data.timestamp).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      : new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    
    // Append the data
    sheet.appendRow([
      timestamp,
      data.name || '',
      data.email || '',
      data.phone || '',
      data.company || '',
      data.budget || '',
      data.message || '',
      data.source || 'Contact Form',
      'New' // Default status
    ]);
    
    // Optional: Send email notification
    sendEmailNotification(data);
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'Data saved successfully' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'OK', message: 'Contact form API is running' }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Optional: Send email notification when form is submitted
 */
function sendEmailNotification(data) {
  const YOUR_EMAIL = 'arunkumark1664@gmail.com'; // Your email
  
  const subject = `New Portfolio Inquiry from ${data.name}`;
  const body = `
New contact form submission:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Company: ${data.company || 'Not provided'}
Budget: ${data.budget || 'Not specified'}

Message:
${data.message}

---
Submitted on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
  `;
  
  try {
    MailApp.sendEmail(YOUR_EMAIL, subject, body);
  } catch (error) {
    Logger.log('Email notification failed: ' + error.toString());
  }
}

/**
 * Test function - run this to verify setup
 */
function testSubmission() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        phone: '9876543210',
        company: 'Test Company',
        budget: '₹25,000 - ₹50,000',
        message: 'This is a test message from the portfolio contact form.',
        timestamp: new Date().toISOString()
      })
    }
  };
  
  const result = doPost(testData);
  Logger.log(result.getContent());
}
