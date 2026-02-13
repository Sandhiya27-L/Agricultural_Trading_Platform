package com.farmerretailer.controller;
import com.farmerretailer.entity.Farmer;
import com.farmerretailer.entity.FarmerDocument;
import com.farmerretailer.repository.FarmerDocumentRepository;
import com.farmerretailer.repository.FarmerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.farmerretailer.service.NotificationService;

import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "*")
public class FarmerDocumentController {

    @Autowired
    private FarmerDocumentRepository documentRepo;

    @Autowired
    private FarmerRepository farmerRepo;

    @Autowired
    private NotificationService notificationService;

    private final String UPLOAD_DIR = "uploads/farmer-docs/";

    // ✅ Farmer uploads document
    @PostMapping("/upload")
    public ResponseEntity<?> uploadDocument(
            @RequestParam("file") MultipartFile file,
            @RequestParam("documentType") String documentType,
            @RequestParam("farmerId") Long farmerId) throws IOException {

        Files.createDirectories(Paths.get(UPLOAD_DIR));

        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
        String filePath = UPLOAD_DIR + fileName.replace("\\", "/"); // normalize slashes
        Files.write(Paths.get(filePath), file.getBytes());



        FarmerDocument doc = new FarmerDocument();
        doc.setFarmerId(farmerId);
        doc.setDocumentType(documentType);
        doc.setFilePath(filePath.toString());
        doc.setStatus("PENDING");
        doc.setUploadedAt(LocalDateTime.now());

        documentRepo.save(doc);
        return ResponseEntity.ok("Document uploaded successfully");
    }

    // ✅ Farmer views own documents
    @GetMapping("/farmer/{farmerId}")
    public List<FarmerDocument> getFarmerDocs(@PathVariable Long farmerId) {
        return documentRepo.findByFarmerId(farmerId);
    }

    // ✅ Admin views pending docs
    @GetMapping("/admin/pending")
    public List<FarmerDocument> getPendingDocs() {
        return documentRepo.findByStatus("PENDING");
    }

    // ✅ Admin approves / rejects
    @PutMapping("/admin/verify/{id}")
    public ResponseEntity<?> verifyDocument(@PathVariable Long id,
                                            @RequestParam String status,
                                            @RequestParam(required = false) String comment) {

        FarmerDocument doc = documentRepo.findById(id).orElseThrow();
        doc.setStatus(status);
        doc.setAdminComment(comment);
        doc.setVerifiedAt(LocalDateTime.now());
        documentRepo.save(doc);

        if ("APPROVED".equalsIgnoreCase(status)) {
            Integer farmerId = doc.getFarmerId().intValue();

            farmerRepo.updateVerificationStatus(farmerId, "VERIFIED");

            Farmer farmer = farmerRepo.findById(farmerId).orElseThrow();

            notificationService.notifyFarmer(
                    doc.getFarmerId(),
                    "Your documents have been verified successfully.",
                    farmer.getEmail()
            );

        }

        return ResponseEntity.ok("Verification updated");
    }

    // ✅ Admin views all documents
    @GetMapping("/admin/all")
    public List<FarmerDocument> getAllDocs() {
        return documentRepo.findAll();
    }


}

