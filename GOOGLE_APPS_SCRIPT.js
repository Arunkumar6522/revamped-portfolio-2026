/**
 * Google Apps Script for Arun Kumar K Portfolio
 * Handles: Contact Form & Resume Downloads
 * 
 * ============================================
 * SETUP INSTRUCTIONS
 * ============================================
 * 
 * 1. Go to https://script.google.com
 * 2. Create a new project, name it "Artarun Portfolio Leads"
 * 3. Paste this entire code
 * 4. Click "Deploy" → "New deployment"
 * 5. Select "Web app"
 * 6. Set "Execute as" to "Me"
 * 7. Set "Who has access" to "Anyone"
 * 8. Click "Deploy" and copy the Web App URL
 * 9. Add URL to your .env.local:
 *    NEXT_PUBLIC_GOOGLE_SCRIPT_URL=your_url_here
 * 
 * ============================================
 * SPREADSHEET INFO
 * ============================================
 * 
 * SPREADSHEET NAME: Artarun Portfolio Leads
 * SHEET NAME: Leads
 * 
 * COLUMNS:
 * A: Timestamp
 * B: Name
 * C: Email
 * D: Phone (Optional)
 * E: Company
 * F: Message
 * G: Source (Contact Form / Resume Download)
 * H: Status
 * 
 * ============================================
 */

// Replace with your Google Sheet ID (from the URL)
// Example: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
const SHEET_ID = '1gnhhD5F8h9Ks6BfwFZY5hZHDO9kolbpyCzgKKaDpgnw';
const SHEET_NAME = 'Leads';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Open the spreadsheet
    let spreadsheet;
    try {
      spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    } catch (error) {
      // If sheet doesn't exist, create one
      spreadsheet = SpreadsheetApp.create('Artarun Portfolio Leads');
      Logger.log('Created new spreadsheet: ' + spreadsheet.getUrl());
    }
    
    // Get or create the sheet
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      // Add headers
      sheet.getRange(1, 1, 1, 8).setValues([[
        'Timestamp',
        'Name', 
        'Email',
        'Phone',
        'Company',
        'Message',
        'Source',
        'Status'
      ]]);
      // Format header row
      sheet.getRange(1, 1, 1, 8)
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
      sheet.setColumnWidth(6, 300); // Message
      sheet.setColumnWidth(7, 120); // Source
      sheet.setColumnWidth(8, 100); // Status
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
      data.message || '',
      data.source || 'Contact Form',
      'New'
    ]);
    
    // Send email notification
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
    .createTextOutput(JSON.stringify({ status: 'OK', message: 'Artarun Portfolio API is running' }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Send email notification when form is submitted
 */
function sendEmailNotification(data) {
  const YOUR_EMAIL = 'arunkumark1664@gmail.com';
  
  const isResume = data.source === 'Resume Download';
  const subject = isResume 
    ? `📄 Resume Downloaded by ${data.name}`
    : `📬 New Portfolio Inquiry from ${data.name}`;
  
  const body = isResume ? `
Someone downloaded your resume!

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Company: ${data.company || 'Not specified'}

---
Submitted on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
  ` : `
New contact form submission:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Company: ${data.company || 'Not specified'}

Message:
${data.message || 'No message'}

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
        message: 'This is a test message.',
        source: 'Contact Form',
        timestamp: new Date().toISOString()
      })
    }
  };
  
  const result = doPost(testData);
  Logger.log(result.getContent());
}

/**
 * Test resume download tracking
 */
function testResumeDownload() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        name: 'HR Manager',
        email: 'hr@company.com',
        phone: '',
        company: 'Infosys',
        message: '',
        source: 'Resume Download',
        timestamp: new Date().toISOString()
      })
    }
  };
  
  const result = doPost(testData);
  Logger.log(result.getContent());
}
