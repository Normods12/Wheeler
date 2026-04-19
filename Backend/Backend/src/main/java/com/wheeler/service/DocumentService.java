package com.wheeler.service;

import com.wheeler.dto.DocumentUploadResponse;
import com.wheeler.entity.UserDocument;
import com.wheeler.entity.UserDocument.DocumentType;
import com.wheeler.entity.UserDocument.VerificationStatus;
import com.wheeler.repository.UserDocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
public class DocumentService {

    @Autowired
    private UserDocumentRepository documentRepository;

    @Value("${file.upload.dir:./uploads}")
    private String uploadDir;

    private static final Set<String> ALLOWED_TYPES = Set.of("application/pdf", "image/jpeg", "image/png");

    public DocumentUploadResponse uploadDocument(Long userId, DocumentType documentType, MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File is required");
        }

        String contentType = file.getContentType();
        if (!ALLOWED_TYPES.contains(contentType)) {
            throw new IllegalArgumentException("Invalid file type. Allowed: PDF, JPEG, PNG");
        }

        try {
            Path uploadPath = Paths.get(uploadDir, "documents");
            Files.createDirectories(uploadPath);

            String extension = getExtension(contentType);
            String fileName = UUID.randomUUID().toString() + extension;
            Path filePath = uploadPath.resolve(fileName);
            Files.write(filePath, file.getBytes());

            UserDocument document = new UserDocument();
            document.setUserId(userId);
            document.setDocumentType(documentType);
            document.setFileUrl("/uploads/documents/" + fileName);
            document.setVerificationStatus(VerificationStatus.PENDING);

            document = documentRepository.save(document);

            return new DocumentUploadResponse(document.getId(), document.getFileUrl(), document.getVerificationStatus());

        } catch (IOException e) {
            throw new RuntimeException("Failed to upload document", e);
        }
    }

    private String getExtension(String contentType) {
        return switch (contentType) {
            case "application/pdf" -> ".pdf";
            case "image/jpeg" -> ".jpg";
            case "image/png" -> ".png";
            default -> "";
        };
    }

    public List<UserDocument> getDocumentsByUserId(Long userId) {
        return documentRepository.findByUserId(userId);
    }
}