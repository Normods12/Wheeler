package com.wheeler.dto;

import com.wheeler.entity.UserDocument.VerificationStatus;
import lombok.Data;

@Data
public class DocumentUploadResponse {

    private Long documentId;
    private String fileUrl;
    private VerificationStatus verificationStatus;
    private String message;

    public DocumentUploadResponse() {}

    public DocumentUploadResponse(Long documentId, String fileUrl, VerificationStatus status) {
        this.documentId = documentId;
        this.fileUrl = fileUrl;
        this.verificationStatus = status;
        this.message = "Document uploaded successfully";
    }
}