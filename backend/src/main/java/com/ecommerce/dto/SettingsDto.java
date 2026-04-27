package com.ecommerce.dto;

import lombok.Data;
import java.util.List;

@Data
public class SettingsDto {
    private Long id;
    private String bannerText;
    private String themeColor;
    private List<Long> featuredProducts;
}
