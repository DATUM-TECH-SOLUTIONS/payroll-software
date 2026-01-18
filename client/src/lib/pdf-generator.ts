import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { format } from 'date-fns';

export const generatePayslipPDF = (employee: any, slip: any) => {
  const doc = new jsPDF() as any;
  const pageWidth = doc.internal.pageSize.width;

  // Header
  doc.setFontSize(22);
  doc.setTextColor(37, 99, 235); // Blue-600
  doc.text('FACTORYPRO ENTERPRISE', pageWidth / 2, 20, { align: 'center' });
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text('Industrial Area, Phase II, New Delhi, India', pageWidth / 2, 28, { align: 'center' });
  
  doc.setDrawColor(200);
  doc.line(15, 35, pageWidth - 15, 35);

  // Employee Details
  doc.setFontSize(12);
  doc.setTextColor(0);
  doc.text(`Employee Name: ${employee.name}`, 15, 45);
  doc.text(`Employee Code: ${employee.employee_code}`, 15, 52);
  doc.text(`Department: ${employee.department}`, 15, 59);
  doc.text(`Designation: ${employee.position}`, 15, 66);

  doc.text(`Statement Period: ${slip.month} ${slip.year}`, pageWidth - 15, 45, { align: 'right' });
  doc.text(`Location: ${employee.location || employee.outlet}`, pageWidth - 15, 52, { align: 'right' });
  doc.text(`Payment Mode: Bank Transfer`, pageWidth - 15, 59, { align: 'right' });

  // Salary Table
  const basic = Math.round(slip.gross_salary * 0.5);
  const hra = Math.round(slip.gross_salary * 0.2);
  const conveyance = Math.round(slip.gross_salary * 0.1);
  const special = slip.gross_salary - basic - hra - conveyance;

  const pf = Math.round(basic * 0.12);
  const esi = employee.salary_type === 'MONTHLY' ? Math.round(slip.gross_salary * 0.0075) : 0;
  const pt = 200;
  const totalDeductions = pf + esi + pt;
  const netPay = slip.gross_salary - totalDeductions;

  doc.autoTable({
    startY: 75,
    head: [['Earnings', 'Amount (INR)', 'Deductions', 'Amount (INR)']],
    body: [
      ['Basic Salary', basic.toLocaleString(), 'Provident Fund (PF)', pf.toLocaleString()],
      ['HRA', hra.toLocaleString(), 'ESI', esi.toLocaleString()],
      ['Conveyance', conveyance.toLocaleString(), 'Professional Tax', pt.toLocaleString()],
      ['Special Allowance', special.toLocaleString(), '', ''],
      [{ content: 'Total Earnings', styles: { fontStyle: 'bold' } }, { content: slip.gross_salary.toLocaleString(), styles: { fontStyle: 'bold' } }, 
       { content: 'Total Deductions', styles: { fontStyle: 'bold' } }, { content: totalDeductions.toLocaleString(), styles: { fontStyle: 'bold' } }]
    ],
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
    styles: { fontSize: 10, cellPadding: 5 }
  });

  const finalY = (doc as any).lastAutoTable.finalY + 10;
  
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text(`Net Payable: INR ${netPay.toLocaleString()}`, pageWidth - 15, finalY, { align: 'right' });

  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');
  doc.setTextColor(150);
  const words = `Amount in words: Rupees ${netPay.toLocaleString()} only`;
  doc.text(words, 15, finalY + 10);

  doc.line(15, finalY + 25, 65, finalY + 25);
  doc.text('Employee Signature', 15, finalY + 32);

  doc.line(pageWidth - 65, finalY + 25, pageWidth - 15, finalY + 25);
  doc.text('Authorized Signatory', pageWidth - 15, finalY + 32, { align: 'right' });

  doc.save(`Payslip_${employee.employee_code}_${slip.month}_${slip.year}.pdf`);
};
