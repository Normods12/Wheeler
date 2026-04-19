package com.wheeler.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Two-Wheeler Rental API")
                        .version("v1")
                        .description("API for Two-Wheeler Rental Platform")
                        .contact(new Contact()
                                .name("SariSa Digitals")
                                .email("support@sarisa.com")));
    }
}