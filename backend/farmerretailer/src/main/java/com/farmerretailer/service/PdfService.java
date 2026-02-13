package com.farmerretailer.service;


import com.farmerretailer.entity.OrdersDetail;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;

import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
public class PdfService {

    public byte[] generateOrderInvoice(List<OrdersDetail> orders) {

        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            Document document = new Document();
            PdfWriter.getInstance(document, out);
            document.open();

            OrdersDetail first = orders.get(0);

            document.add(new Paragraph("ORDER INVOICE", FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16)));
            document.add(new Paragraph(" "));
            document.add(new Paragraph("Order ID: " + first.getOrderId()));
            document.add(new Paragraph("Retailer: " + first.getRetailer().getName()));
            document.add(new Paragraph("Email: " + first.getRetailer().getEmail()));
            document.add(new Paragraph(" "));

            PdfPTable table = new PdfPTable(4);
            table.setWidthPercentage(100);
            table.addCell("Product");
            table.addCell("Qty");
            table.addCell("Price");
            table.addCell("Total");

            double grandTotal = 0;

            for (OrdersDetail o : orders) {
                double lineTotal = o.getPrice() * o.getQuantity();
                table.addCell(o.getProduct().getProductName());
                table.addCell(String.valueOf(o.getQuantity()));
                table.addCell(String.valueOf(o.getPrice()));
                table.addCell(String.valueOf(lineTotal));
                grandTotal += lineTotal;
            }

            document.add(table);
            document.add(new Paragraph(" "));
            document.add(new Paragraph("Grand Total: ₹" + grandTotal));

            document.close();
        } catch (Exception e) {
            e.printStackTrace();
        }

        return out.toByteArray();
    }
}
