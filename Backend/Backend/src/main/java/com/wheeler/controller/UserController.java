package com.wheeler.controller;

import com.wheeler.dto.DocumentUploadResponse;
import com.wheeler.entity.UserDocument;
import com.wheeler.entity.UserDocument.DocumentType;
import com.wheeler.entity.Users;
import com.wheeler.service.DocumentService;
import com.wheeler.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private DocumentService documentService;

    @GetMapping("/profile")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<Users> getProfile(Authentication authentication) {
        String email = authentication.getName();
        Users user = userService.getByEmail(email);
        return ResponseEntity.ok(user);
    }

    @PostMapping("/upload-document")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<DocumentUploadResponse> uploadDocument(
            Authentication authentication,
            @RequestParam DocumentType documentType,
            @RequestParam MultipartFile file) {

        String email = authentication.getName();
        Users user = userService.getByEmail(email);

        DocumentUploadResponse response = documentService.uploadDocument(
                user.getId(),
                documentType,
                file);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/documents")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<List<UserDocument>> getUserDocuments(Authentication authentication) {
        String email = authentication.getName();
        Users user = userService.getByEmail(email);
        List<UserDocument> documents = documentService.getDocumentsByUserId(user.getId());
        return ResponseEntity.ok(documents);
    }
}