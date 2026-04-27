package com.ecommerce.service;

import com.ecommerce.dto.SettingsDto;
import com.ecommerce.entity.Settings;
import com.ecommerce.repository.SettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SettingsService {

    private final SettingsRepository settingsRepository;

    public Settings getSettings() {
        return settingsRepository.findAll().stream().findFirst().orElseGet(() -> {
            Settings defaultSettings = new Settings();
            defaultSettings.setBannerText("Welcome to our store!");
            defaultSettings.setThemeColor("#000000");
            return settingsRepository.save(defaultSettings);
        });
    }

    public Settings updateSettings(SettingsDto settingsDto) {
        Settings settings = getSettings();
        settings.setBannerText(settingsDto.getBannerText());
        settings.setThemeColor(settingsDto.getThemeColor());
        settings.setFeaturedProducts(settingsDto.getFeaturedProducts());
        return settingsRepository.save(settings);
    }
}
