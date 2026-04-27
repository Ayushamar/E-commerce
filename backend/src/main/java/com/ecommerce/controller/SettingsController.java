package com.ecommerce.controller;

import com.ecommerce.dto.SettingsDto;
import com.ecommerce.entity.Settings;
import com.ecommerce.service.SettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
@RequiredArgsConstructor
public class SettingsController {

    private final SettingsService settingsService;

    @GetMapping
    public ResponseEntity<Settings> getSettings() {
        return ResponseEntity.ok(settingsService.getSettings());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping
    public ResponseEntity<Settings> updateSettings(@RequestBody SettingsDto settingsDto) {
        return ResponseEntity.ok(settingsService.updateSettings(settingsDto));
    }
}
